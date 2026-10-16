// call / apply / bind 重定义this对象

// call 和 apply 的区别在于传参方式不同，call 是直接传入参数, 用逗号分隔，apply 是将参数放在数组中传入。
// bind 方法会返回一个新的函数，且不会立即执行，而是需要手动调用。bind 方法可以传入参数，也可以不传入参数。

/* eslint-disable no-extend-native */
Function.prototype.myCall = function (context, ...args) {
    context = context == null ? window : Object(context);
    const key = Symbol("fn");
    context[key] = this;
    const result = context[key](...args);
    delete context[key];
    return result;
};

Function.prototype.myApply = function (context, args = []) {
    context = context == null ? window : Object(context);
    const key = Symbol("fn");
    context[key] = this;
    const res = context[key](...args);
    delete context[key];
    return res;
};

Function.prototype.myBind = function (context, ...args) {
    const fn = this;
    function F(...newArgs) {
        return fn.apply(this instanceof F ? this : context, args.concat(newArgs));
    }
    F.prototype = Object.create(fn.prototype);
    return F;
}
/* eslint-enable no-extend-native */