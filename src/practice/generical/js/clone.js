// 浅拷贝
// 只复制第一层：嵌套对象 / 数组仍然共享引用。
// 不复制原型链：只复制自身属性。
// 只复制可枚举属性：不可枚举属性不会被复制（Object.assign、扩展运算符、上面的手写实现都是如此）。
// Symbol 属性：Object.assign 和扩展运算符会复制可枚举的 Symbol 属性；for...in 不会。
// 特殊对象：Date、RegExp、Map、Set 等用上述方法会变成普通对象或空对象，需要额外处理，但一般浅拷贝面试题只要求普通对象和数组。

const obj = {
    name: '小明',
    info: { age: 18 },
    [Symbol('id')]: 1
};
// 1.Obejct.assign() 方法用于将所有可枚举的自有属性从一个或多个源对象复制到目标对象。它将返回目标对象。
const copy1 = Object.assign({}, obj);

// 2.扩展运算符（Spread Operator）可以将一个对象展开为多个独立的属性。它也可以用于浅拷贝对象。
const copy2 = { ...obj };

// 3.数组浅拷贝
const arr = [1, 2, 3, [4, 5]];
const copyArr1 = arr.slice(); // 从数组中返回特定的元素(浅拷贝), 返回一个新数组(该方法不会改变原始数组). array.slice(start(包含该元素), end(不包含该元素))
const copyArr2 = [...arr]; // 使用扩展运算符创建一个新的数组副本。
const copyArr3 = Array.from(arr); // 使用 Array.from() 方法创建一个新的数组副本。
const copyArr4 = arr.concat(); // 使用 concat() 方法创建一个新的数组副本。

// 4.手写浅拷贝函数 - Reflect.ownKeys + propertyIsEnumerable 过滤可枚举自有属性，区分数组和对象即可
function shallowClone(target) {
    // 基本类型和null直接返回
    if (target === null || typeof target !== "object") return target;

    // 区分数组和普通对象
    const clone = Array.isArray(target) ? [] : {};

    // 复制自身可枚举属性(包括Symbol)
    Reflect.ownKeys(target).forEach(key => {
        if (Object.prototype.propertyIsEnumerable.call(target, key)) {
            clone[key] = target[key];
        }
    })

    return clone;
}

const copy = shallowClone(obj);

console.log(copy.name);        // 小明
console.log(copy.info === obj.info); // true，引用类型共享
console.log(copy[Object.getOwnPropertySymbols(obj)[0]]); // 1


// 深拷贝：递归复制对象的所有层级，嵌套的引用类型也会创建新的内存地址，新旧对象完全独立，互不影响
// 1. JSON.parse(JSON.stringify(obj))
// 缺点: 
// undefined、函数、Symbol 会丢失
// Date 变成字符串
// RegExp 变成空对象 { }
// NaN、Infinity 变成 null
// 循环引用直接报错
// 无法处理 Map、Set

// 2. structuredClone(obj)（现代浏览器）
// const copy = structuredClone(obj);
// 优点： 原生支持循环引用、Date、RegExp、Map、Set、ArrayBuffer 等。
// 缺点： 不支持函数、DOM 节点、属性描述符、getter / setter。

// 3. Lodash 的 _.cloneDeep(obj) 方法
// 生产环境可直接用 _.cloneDeep(obj)，功能完善。

// 4. 手写深拷贝函数
// 核心是：
// 递归 + WeakMap 解决循环引用
// 区分数组和对象
// 处理 Date、RegExp、Map、Set 等特殊类型
// 复制可枚举自有属性（含 Symbol）
function deepClone(target, map = new WeakMap()) { // WeakMap 记录已拷贝对象
    // 基本类型和函数直接返回(函数通常不克隆,直接引用)
    if (target === null || typeof target !== "object") return target;

    // 处理循环引用
    if (map.has(target)) return map.get(target);

    // 处理特殊对象
    if (target instanceof Date) return new Date(target); // 单独创建新实例
    if (target instanceof RegExp) return new RegExp(target.source, target.flags); // 单独创建新实例

    if (target instanceof Map) { // 遍历并递归拷贝键和值
        const clone = new Map();
        map.set(target, clone);
        target.forEach((value, key) => {
            clone.set(deepClone(key, map), deepClone(value, map));
        });
        return clone;
    }

    if (target instanceof Set) { // 遍历并递归拷贝键和值
        const clone = new Set();
        map.set(target, clone);
        target.forEach(value => {
            clone.add(deepClone(value, map));
        });
        return clone;
    }

    // 处理数组和普通对象
    const clone = Array.isArray(target) ? [] : {};
    map.set(target, clone);

    // 复制自身可枚举属性(包括Symbol)
    Reflect.ownKeys(target).forEach(key => {
        if (Object.prototype.propertyIsEnumerable.call(target, key)) {
            clone[key] = deepClone(target[key], map);
        }
    });

    return clone;
}

const objDeep = {
    name: '小明',
    info: { age: 18, hobbies: ['篮球', '音乐'] },
    date: new Date(),
    reg: /abc/g,
    map: new Map([['k', { v: 1 }]]),
    set: new Set([1, 2, { a: 3 }]),
    [Symbol('id')]: 123
};
objDeep.self = objDeep; // 循环引用

const copyDeep = deepClone(objDeep);

console.log(copyDeep.info === objDeep.info);       // false
console.log(copyDeep.info.hobbies === objDeep.info.hobbies); // false
console.log(copyDeep.date instanceof Date);    // true
console.log(copyDeep.reg instanceof RegExp);   // true
console.log(copyDeep.map.get('k') === objDeep.map.get('k')); // false
console.log(copyDeep.set.has(1) === objDeep.set.has(1)); // false
console.log(copyDeep.self === copyDeep);           // true



// Proxy 用于修改某些操作的默认行为，等同于在语言层面做出修改
// Proxy 可以理解成，在目标对象之前架设一层“拦截”，外界对该对象的访问，都必须先通过这层拦截，因此提供了一种机制，可以对外界的访问进行过滤和改写。
// Proxy 这个词的原意是代理，用在这里表示由它来“代理”某些操作，可以译为“代理器”
// var proxy = new Proxy(target, handler); new Proxy()表示生成一个Proxy实例，target参数表示所要拦截的目标对象，handler参数也是一个对象，用来定制拦截行为
// Proxy支持的拦截操作(共13种): get, set, has, deleteProperty, ownKeys, getOwnPropertyDescriptor, defineProperty, getPrototypeOf, setPrototypeOf, isExtensible, preventExtensions, seal, freeze

// ex: 对一个空对象架设了一层拦截,重定义了属性的读取(get)和设置(set)行为
// var obj = new Proxy({}, {
//     get: function (target, propKey, receiver) {
//         console.log(`getting ${propKey}!`);
//         return Reflect.get(target, propKey, receiver);
//     },
//     set: function (target, propKey, value, receiver) {
//         console.log(`setting ${propKey}!`);
//         return Reflect.set(target, propKey, value, receiver);
//     }
// });


// Reflect对象与Proxy对象一样，也是 ES6 为了操作对象而提供的新 API。Reflect对象的设计目的有这样几个。
// 1. 将Object对象的一些明显属于语言内部的方法（比如Object.defineProperty），放到Reflect对象上。现阶段，某些方法同时在Object和Reflect对象上部署，未来的新方法将只部署在Reflect对象上。
// 2. 修改某些Object方法的返回结果，让其变得更合理。比如，Object.defineProperty(obj, name, desc)在无法定义属性时，会抛出一个错误，而Reflect.defineProperty(obj, name, desc)则会返回false。。
// 3. 让Object操作都变成函数行为。某些Object操作是命令式，比如name in obj和delete obj[name]，而Reflect.has(obj, name)和Reflect.deleteProperty(obj, name)让它们变成了函数行为。
// 老写法
// 'assign' in Object // true
// 新写法
// Reflect.has(Object, 'assign') // true
// 4. Reflect对象的方法与Proxy对象的方法一一对应，只要是Proxy对象的方法，就能在Reflect对象上找到对应的方法。这就让Proxy对象可以方便地调用对应的Reflect方法，完成默认行为，作为修改行为的基础。也就是说，不管Proxy怎么修改默认行为，你总可以在Reflect上获取默认行为。

// 有了Reflect对象以后，很多操作会更易读
// 老写法
// Function.prototype.apply.call(Math.floor, undefined, [1.75]) // 1
// 新写法
// Reflect.apply(Math.floor, undefined, [1.75]) // 1


// Object.defineProperty() 允许精确地添加或修改对象上的属性。
// ex: 
// const object1 = {};
// Object.defineProperty(object1, "property1", {
//     value: 42,
//     writable: false,
// });
// object1.property1 = 77;
// // Throws an error in strict mode
// console.log(object1.property1);
// // Expected output: 42


// Object.prototype.hasOwnProperty() 方法返回一个布尔值，表示对象自有属性（而不是继承来的属性）中是否具有指定的属性。
// ex:
// const object1 = {};
// object1.property1 = 42;
// console.log(object1.hasOwnProperty("property1")); // Expected output: true
// console.log(object1.hasOwnProperty("toString")); // Expected output: false

// 静态方法 Reflect.ownKeys() 返回一个由目标对象自身的属性键组成的数组。

