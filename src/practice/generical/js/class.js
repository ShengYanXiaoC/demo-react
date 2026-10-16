// new 
function myNew(Ctor, ...args) {
    if (typeof Ctor !== 'function') {
        throw new TypeError('Ctor must be a function');
    }

    // 1. 创建一个新对象
    const obj = Object.create(Ctor.prototype);
    // 2. 执行构造函数, 将 this 指向新对象
    const res = Ctor.apply(obj, args);
    // 3. 返回新对象或构造函数返回的对象
    return res !== null && (typeof res === 'object' || typeof res === 'function') ? res : obj;
}

// instanceof
// instanceof 运算符用于检测构造函数的 prototype 属性是否出现在某个实例对象的原型链上。其返回值是一个布尔值。
// object instanceof constructor
function myInstanceof(left, right) {
    if (left == null || (typeof left !== 'object' && typeof left !== 'function')) return false;

    let proto = Object.getPrototypeOf(left); // 返回[[Prototype]]的值，即对象的原型
    while (proto) {
        if (proto === right.prototype) return true;
        proto = Object.getPrototypeOf(proto);
    }
    return false;
}

// 寄生组合继承
function Parent(name) {
    this.name = name;
}
Parent.prototype.sayName = function () {
    console.log(this.name);
};

function Child(name, age) {
    Parent.call(this, name); // 调用父类构造函数, 继承实例属性
    this.age = age;
}
Child.prototype = Object.create(Parent.prototype); // 创建一个父类原型的副本, 继承父类原型属性和方法
Child.prototype.constructor = Child; // 修正构造函数指向