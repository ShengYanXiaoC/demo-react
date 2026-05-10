// 尾调用
// 1.阶乘函数
function factorial(n, total) {
  if (n === 1) {
    return total;
  }
  return factorial(n - 1, total * n);
}

// 2.Fibonacci函数
function fibonacci(n, ac1 = 1, ac2 = 1) {
  if (n <= 1) {
    return ac2;
  }

  return factorial(n - 1, ac2, ac1 + ac2);
}

// 柯里化(currying)指的是将一个多参数的函数拆分成一系列函数, 每个拆分后的函数都只接受一个参数(unary)
//
function add(a) {
  return function (b) {
    return a + b;
  };
}
// 或者采用箭头函数写法
const add1 = (a) => (b) => a + b;

const f = add(1);
f(1);
// 上面代码中, 函数 add 只接受一个参数 a, 返回一个函数 f. 函数 f 也只接受一个参数 b.

// async/await use:
// node /Users/shengyanxiao/Documents/Cathy/Demo/demo-react/src/practice/generical/test.js
// 1. read files
const fs = require("fs");
const util = require("util");
const myReadFile = util.promisify(fs.readFile);

async function readFiles() {
  try {
    let data1 = await myReadFile(
      "/Users/shengyanxiao/Documents/Cathy/Demo/demo-react/src/practice/generical/resources/file1.js",
    );
    let data2 = await myReadFile(
      "/Users/shengyanxiao/Documents/Cathy/Demo/demo-react/src/practice/generical/resources/file2.js",
    );
    console.log("content is: " + data1 + data2);
  } catch (error) {
    console.log(error);
  }
}
readFiles();
// 2. send AJAX
// axios
function sendAJAX() {
  return new Promise((resolve, reject) => {});
}
let btn = document.querySelector("#btn");
btn.addEventListener("click", async function () {
  let data = await sendAJAX("https:...");
  console.log(data);
});
