// 柯里化 curry - 把一个接收多个参数的函数, 转换成一系列只接收一个参数的函数, 直到参数收集够了,才执行原函数

function curry(fn) {
    return function curried(...args) {
        // 参数够了, 执行原函数
        // fn.length 获取原函数的参数个数, 不包含默认参数、rest参数.
        if (args.length >= fn.length) return fn.apply(this, args); // 保证调用时的this不丢失
        // 参数不够, 返回一个函数, 继续收集参数
        return function (...args2) {
            return curried.apply(this, args.concat(args2)); // args.concat(args2) 参数累计
        }
    }
}

// 普通函数
function add(a, b, c) {
    return a + b + c;
}

const curriedAdd = curry(add);

// 柯里化后
add(1, 2, 3);      // 6
curriedAdd(1)(2)(3); // 6
curriedAdd(1, 2)(3); // 6
curriedAdd(1)(2, 3); // 6

// 应用场景
// 1. 参数复用与预设
const add5 = curriedAdd(5); // 固定第一个参数为5
add5(2)(3); // 10
add5(1, 4); // 10

// 柯里化可固定部分参数, 生成专用函数. 例如正则校验:
const check = reg => text => reg.test(text);
const hasNumber = check(/\d+/);
hasNumber('abc'); // false
hasNumber('abc123'); // true
// 通过复用正则表达式参数, 简化调用逻辑

// 2. 延迟执行 - 先收集参数, 最后再执行
// 在事件处理中提前绑定参数, 延迟到触发时执行:
const handleClick = id => event => console.log(id, event.target);
document.querySelector("#btn").addEventListener("click", handleClick(123));


// 3. 函数组合 - 柯里化可以方便地实现函数组合, 将多个(单一职责)小函数组合成一个大函数(复杂逻辑链)
const compose = (...fns) => fns.reduce((a, b) => (...args) => a(b(...args)));


// 柯里化通过参数拆分和闭包机制，提供了一种灵活的函数抽象方式。
// 其核心价值在于参数复用和函数组合，适用于需要动态生成函数或简化多参数调用的场景（如配置预设、事件处理）。
// 实际开发中需权衡可读性与灵活性，避免滥用导致性能问题。

// 闭包的定义是：函数可以“记住”并访问它定义时的作用域，即使它在当前词法环境之外执行。
// 换句话说，外层函数的变量可以被内层函数记住。这正是柯里化能够“逐步记住参数”的关键。

