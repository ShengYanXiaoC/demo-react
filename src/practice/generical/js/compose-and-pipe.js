// compose 和 pipe 都是函数组合工具: 把多个函数组合成一个函数, 数据依次流经各个函数
// 区别只在于执行方向:
// compose: 从右到左执行，符合数学写法 f(g(h(x)))
// pipe: 从左到右执行，更符合阅读顺序 h(g(f(x))) 的直观表达

// 核心实现: redux + 闭包

const compose = (...fns) => fns.reduce((a, b) => (...args) => a(b(...args)));
const pipe = (...fns) => fns.reduce((a, b) => (...args) => b(a(...args)));


const toUpper = s => s.toUpperCase();
const exclaim = s => s + '!';
const repeat = s => s + s;

// compose: toUpper(exclaim(repeat('hi'))) => 'HIHI!'
const composed = compose(toUpper, exclaim, repeat);
console.log(composed('hi')); // HIHI!

// pipe: toUpper(exclaim(repeat('hi'))) 但书写顺序从左到右
const piped = pipe(repeat, exclaim, toUpper);
console.log(piped('hi')); // HIHI!

// 作用:
// 1.消除嵌套调用: f(g(h(x))) → compose(f, g, h)(x)
// 2.提高可读性: 数据流向清晰, 像管道一样
// 3.函数复用: 每个小函数独立、可测试, 组合后完成复杂逻辑
// 4.Pointfree风格: 不暴漏数据参数, 只关心函数组合
// 5.中间件组合: Redux、Koa等框架的核心实现

// 应用
// 1.Redux 的 compose
// 用于增强store, 如应用中间件:
// import { createStore, applyMiddleware, compose } from 'redux';
// const enhancer = compose(
//     applyMiddleware(thunk, logger),
//     window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
// );
// const store = createStore(reducer, enhancer);

// 2.Koa / Express 中间件洋葱模型
// const compose = require('koa-compose');
// const fn = compose([middleware1, middleware2, middleware3]);
// fn(ctx);

// 3.React高阶组件(HOC)
// const enhance = compose(
//     withRouter,
//     connect(mapStateToProps),
//     withStyles(styles)
// );
// export default enhance(MyComponent);

// 4.数据处理
// const formatUser = pipe(
//     trimName,
//     capitalize,
//     addPrefix('用户：')
// );
// formatUser('  小明  '); // 用户：小明


// Koa 是一个基于 Node.js 平台的 web 开发框架，它的基础架构完全由中间件组成，这使得它可以更轻松地构建复杂的 web 应用程序。
// Koa 中间件可以被分为两类，一类是处理请求的中间件函数，一类是处理响应的中间件函数。