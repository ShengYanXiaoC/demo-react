class CustomPromise {
  constructor(executor) {
    this.promiseState = "pending";
    this.promiseResult = null;
    this.callbacks = [];

    // resolve函数
    const resolve = (data) => {
      // 保证状态只能修改一次
      if (this.promiseState !== "pending") {
        return;
      }
      // 1.改变对象状态(promiseState)
      this.promiseState = "fullfilled";
      // 2.设置对象结果值(promiseResult)
      this.promiseResult = data;
      // 调用成功的回调函数 - 异步任务; 指定多个回调
      setTimeout(() => {
        // 回调函数 异步执行
        this.callbacks.forEach((item) => {
          if (item.onResolved) {
            item.onResolved(data);
          }
        });
      });
    };

    // resolve函数
    const reject = (data) => {
      // 保证状态只能修改一次
      if (this.promiseState !== "pending") {
        return;
      }
      // 1.改变对象状态(promiseState)
      this.promiseState = "rejected";
      // 2.设置对象结果值(promiseResult)
      this.promiseResult = data;
      // 调用失败的回调函数 - 异步任务; 指定多个回调
      setTimeout(() => {
        // 回调函数 异步执行
        this.callbacks.forEach((item) => {
          if (item.onRejected) {
            item.onRejected(data);
          }
        });
      });
    };

    // try-catch: 处理 抛出异常 改变状态的情况
    try {
      // 同步调用执行器函数
      executor(resolve, reject);
    } catch (error) {
      // 修改 promise 对象状态为 失败
      reject(error);
    }
  }

  then(onResolved, onRejected) {
    // 判断回调函数参数
    if (typeof onRejected !== "function") {
      onRejected = (reason) => {
        throw reason; //抛出错误 由后续的操作处理/捕获
      };
    }

    if (typeof onResolved !== "function") {
      onResolved = (value) => value;
    }

    return new CustomPromise((resolve, reject) => {
      //  封装函数
      const callback = (type) => {
        try {
          // 获取回调函数的执行结果
          let result = type(this.promiseResult);
          if (result instanceof CustomPromise) {
            // 如果是 Promise 类型的对象
            result.then(
              (v) => {
                resolve(v);
              },
              (r) => {
                reject(r);
              },
            );
          } else {
            // 如果对象状态为成功
            resolve(result);
          }
        } catch (error) {
          reject(error);
        }
      };
      // 调用回调函数
      if (this.promiseState === "fullfilled") {
        setTimeout(() => {
          // 回调函数 异步执行
          callback(onResolved);
        });
      } else if (this.promiseState === "rejected") {
        setTimeout(() => {
          // 回调函数 异步执行
          callback(onRejected);
        });
      } else {
        // "pending"
        // 保存回调函数
        this.callbacks.push({
          onResolved: function () {
            callback(onResolved);
          },
          onRejected: function () {
            callback(onRejected);
          },
        });
      }
    });
  }

  catch(onRejected) {
    return this.then(undefined, onRejected);
  }

  static resolve(value) {
    // 返回 promise对象
    return new CustomPromise((resolve, reject) => {
      if (value instanceof CustomPromise) {
        value.then(
          (v) => {
            resolve(v);
          },
          (r) => {
            reject(r);
          },
        );
      } else {
        resolve(value);
      }
    });
  }

  static reject(reason) {
    return new CustomPromise((resolve, reject) => {
      reject(reason);
    });
  }

  static all(promises) {
    return new CustomPromise((resolve, reject) => {
      let count = 0;
      let results = [];
      for (let i = 0; i < promises.length; i++) {
        let promise = promises[i];
        if (promise instanceof CustomPromise) {
          promise.then(
            (v) => {
              ++count;
              results[i] = v;
              if (count === promises.length) {
                resolve(results);
              }
            },
            (r) => {
              reject(r);
            },
          );
        } else {
          CustomPromise.resolve(promise).then((v) => {
            ++count;
            results[i] = v;
            if (count === promises.length) {
              resolve(results);
            }
          });
        }
      }
    });
  }

  static race = function (promises) {
    return new CustomPromise((resolve, reject) => {
      for (let i = 0; i < promises.length; i++) {
        let promise = promises[i];
        if (promise instanceof CustomPromise) {
          promise.then(
            (v) => {
              resolve(v);
            },
            (r) => {
              reject(r);
            },
          );
        } else {
          CustomPromise.resolve(promise).then((v) => {
            resolve(v);
          });
        }
      }
    });
  };
}

export default CustomPromise;

// ex1 同步任务:
// let p = new CustomPromise((resolve, reject) => {
//     resolve("OK")
// })
// p.then(val => {
//     console.log(val)
// }, reason => {
//     console.warn(reason)
// })

// ex2 异步任务:
// let p = new CustomPromise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("OK")
//     }, 1000);
// })
// p.then(val => {
//     console.log(val)
// }, reason => {
//     console.warn(reason)
// })

// ex3: 指定多个回调
// let p = new CustomPromise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("OK")
//     }, 1000);
// })
// p.then(val => {
//     console.log("first: ", val)
// }, reason => {
//     console.warn("first: ", reason)
// })
// p.then(val => {
//     console.log("second: ", val)
// }, reason => {
//     console.warn("second: ", reason)
// })

// ex4 同步任务 then 返回结果:
// let p = new CustomPromise((resolve, reject) => {
//     resolve("OK")
// })
// const res = p.then(val => {
//     console.log(val)
//     // return "Hello"
//     // return new CustomPromise((resolve, reject) => {
//     //     resolve("success")
//     //     reject("error")
//     // })
//     // 抛出异常
//     throw new Error("failed")
// }, reason => {
//     console.warn(reason)
// })

// ex5 异步任务 then 返回结果:
// let p = new CustomPromise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("OK")
//     }, 1000)
// })
// const res = p.then(val => {
//     console.log(val)
//     // return "Hello"
//     // return new CustomPromise((resolve, reject) => {
//     //     resolve("success")
//     //     reject("error")
//     // })
//     // 抛出异常
//     // throw new Error("failed")
// }, reason => {
//     console.warn(reason)
//     throw new Error("failed")
// })

// ex6 catch方法与异常穿透:
