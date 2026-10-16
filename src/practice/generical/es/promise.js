// 异步加载图片
function loadImageAsync(url) {
  return new Promise(function (resolve, reject) {
    const image = new Image();

    image.onload = function () {
      resolve(image);
    };

    image.onerror = function () {
      reject(new Error("Could not load image at " + url));
    };

    image.src = url;
  });
}

// 用Promise对象实现的 Ajax 操作的例子。
const getJSON = function (url) {
  const promise = new Promise(function (resolve, reject) {
    const handler = function () {
      if (this.readyState !== 4) {
        return;
      }
      if (this.status === 200) {
        resolve(this.response);
      } else {
        reject(new Error(this.statusText));
      }
    };
    const client = new XMLHttpRequest();
    client.open("GET", url);
    client.onreadystatechange = handler;
    client.responseType = "json";
    client.setRequestHeader("Accept", "application/json");
    client.send();
  });

  return promise;
};

getJSON("/posts.json").then(
  function (json) {
    console.log("Contents: " + json);
  },
  function (error) {
    console.error("出错了", error);
  },
);

// Promise.all - 返回一个新的promise
// 所有的promise都成功才成功(返回的结果值是所有promise成功结果值组成的数组 [[PromiseResult]]: [value1, value2, value3])
// 只要有一个失败了就直接失败(返回的结果值是失败promise的结果值 [[PromiseResult]]: value)
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const arr = Array.from(promises);
    if (arr.length === 0) return resolve([]);

    const res = [];
    let count = 0;
    arr.forEach((p, i) => {
      Promise.resolve(p).then(value => {
        res[i] = value;
        if (++count === arr.length) resolve(res);
      }, reject);
    });
  })
}


// Promise.race - 返回一个新的promise
// 第一个完成的promise的结果状态就是最终的结果状态
function promiseRace(promises) {
  return new Promise((resolve, reject) => {
    Array.from(promises).forEach(p => {
      Promise.resolve(p).then(resolve, reject);
    })
  });
}


// Promise.allSettled - 返回一个新的promise对象(fullfilled)
// 所有的promise对象都发生状态变更(不论是fullfilled还是rejected), 返回的promise才会发生状态变更
// [[PromiseResult]]:[{status: "fullfilled", value: value}, {status: "rejected", reason: AggregateError...}]
function promiseAllSettled(promises) {
  return new Promise((resolve) => {
    const arr = Array.from(promises);
    if (arr.length === 0) return resolve([]);

    const res = [];
    arr.forEach(p => {
      Promise.resolve(p).then(value => {
        res.push({ status: "fullfilled", value: value })
        if (res.length === arr.length) resolve(res);
      }, err => {
        res.push({ status: "rejected", reason: err })
        if (res.length === arr.length) resolve(res);
      })
    })
  })
}

function promiseAllSettled2(promises) {
  return Promise.all(
    Array.from(promises).map(p =>
      Promise.resolve(p).then(
        value => ({ status: 'fulfilled', value }),
        reason => ({ status: 'rejected', reason })
      )
    )
  );
}


// Promise.any - 返回一个新的promise对象
// 只要有一个promise对象变成fullfilled状态, 返回的promise就会变成fullfilled状态 [[PromiseResult]]: value
// 所有promise变成rejected, 才会变成rejected状态 [[PromiseResult]] {errors: [value1, value2], message: "All promises were rejected", stack: "AggregateError: All promises were rejected"}
function promiseAny(promises) {
  return new Promise((resolve, reject) => {
    const arr = Array.from(promises);
    if (arr.length === 0) return reject(new Error('All promises were rejected'));

    const errors = []
    arr.forEach(p => {
      Promise.resolve(p).then(resolve, err => {
        errors.push(err);
        if (errors.length === arr.length) reject({ errors, message: "All promises were rejected", stack: "AggregateError: All promises were rejected" })
      })
    })
  })
}