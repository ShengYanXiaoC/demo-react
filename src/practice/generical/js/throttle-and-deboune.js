export function throttle(fn, delay) {
    let last = 0;
    return function (...args) {
        const now = Date.now();
        if (now - last >= delay) {
            last = now;
            // this 和 args 是返回函数被调用时的上下文和参数
            // 如果直接调用, fn 执行时，this 可能会丢失，变成 undefined 或全局对象
            // fn.apply(this, args) 就能把调用时的 this 原样传回去
            // 用当前上下文 this 和参数数组 args 去调用 fn，保证函数执行时 this 不丢失、参数完整传递。
            fn.apply(this, args); // 调用原函数并传递参数, 等同于fn.call(this, ...args)
        }

    }
}

export function debounce(fn, delay, immediate = false) {
    let timer = null;
    return function (...args) {
        if (timer) clearTimeout(timer);
        if (immediate && !timer) {
            fn.apply(this, args);
        }

        timer = setTimeout(() => {
            if (!immediate) fn.apply(this, args);
        }, delay);
    }
}
