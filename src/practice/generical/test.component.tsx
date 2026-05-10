import { AnyARecord } from "dns";
// import { CustomPromise } from "./es/custom-promise"
import CustomPromise from "./es/custom-promise-class";

function Test() {
  return (
    <>
      <div>
        <h5>Promise</h5>
        <button
          key="promise-then-synchronous"
          onClick={() => {
            let p = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                resolve("OK");
              },
            );
            const res = p.then(
              (val: any) => {
                // console.log(val)
                // return "Hello"
                // return new CustomPromise((resolve: (value: any) => void, reject: (reason?: any) => void) => {
                //     // resolve("success")
                //     reject("error")
                // })
                // 抛出异常
                throw new Error("failed");
              },
              (reason: any) => {
                console.warn(reason);
              },
            );
            console.log(res);
          }}
        >
          Custom Promise: return Promise instance in then function (Synchronous)
        </button>

        <button
          key="promise-then-asynchronous"
          onClick={() => {
            let p = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                setTimeout(() => {
                  resolve("OK");
                  // reject("error")
                }, 1000);
              },
            );
            const res = p.then(
              (val: any) => {
                console.log(val);
                // return "Hello"
                return new CustomPromise(
                  (
                    resolve: (value: any) => void,
                    reject: (reason?: any) => void,
                  ) => {
                    // resolve("success")
                    reject("error");
                  },
                );
                // 抛出异常
                // throw new Error("failed")
              },
              (reason: any) => {
                // console.warn(reason)
                throw new Error("failed");
              },
            );
            console.log(res);
          }}
        >
          Custom Promise: return Promise instance in then function
          (Asynchronous)
        </button>

        <button
          key="promise-catch"
          onClick={() => {
            let p = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                setTimeout(() => {
                  // resolve("ok")
                  reject("failled");
                }, 1000);
              },
            );
            const res = p
              .then() // 值传递
              .then((val: any) => {
                console.log("val: ", val);
                console.log(222);
              })
              .then((val: any) => {
                console.log(333);
              })
              .catch((reason: any) => {
                console.log("catch");
                console.warn(reason);
                // throw new Error("failed")
              });
            console.log(res);
          }}
        >
          Custom Promise: catch function
        </button>

        <button
          key="promise-resolve"
          onClick={() => {
            // const res = CustomPromise.resolve(1)
            // const res = CustomPromise.resolve(new CustomPromise((resolve: (value: any) => void, reject: (reason?: any) => void) => reject("test")))
            const res = CustomPromise.resolve(CustomPromise.resolve("Success"));
            console.log(res);
          }}
        >
          Custom Promise: resolve function
        </button>

        <button
          key="promise-reject"
          onClick={() => {
            // const res = CustomPromise.reject(new Error("failed"))
            const res = CustomPromise.reject(
              new CustomPromise(
                (
                  resolve: (value: any) => void,
                  reject: (reason?: any) => void,
                ) => resolve("test"),
              ),
            );
            console.log(res);
          }}
        >
          Custom Promise: reject function
        </button>

        <button
          key="promise-all"
          onClick={() => {
            let p1 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                setTimeout(() => {
                  resolve(111);
                }, 2000);
              },
            );
            let p2 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                setTimeout(() => {
                  resolve(222);
                }, 1000);
              },
            );
            let p3 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                // reject(333)
                resolve(333);
              },
            );
            let p4 = 444;
            const res = CustomPromise.all([p1, p2, p3, p4]);
            res
              .then((result: AnyARecord) => {
                console.log("then is triggered");
                console.log("result: ", result);
              })
              .catch((err: any) => console.warn(err));
            console.log(res);
          }}
        >
          Custom Promise: all function
        </button>

        <button
          key="promise-race"
          onClick={() => {
            let p1 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                setTimeout(() => {
                  resolve(111);
                }, 2000);
              },
            );
            let p2 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                setTimeout(() => {
                  resolve(222);
                }, 1000);
              },
            );
            let p3 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                reject(333);
                // resolve(333)
              },
            );
            let p4 = 444;
            const res = CustomPromise.race([p1, p2, p3, p4]);
            res
              .then((result: AnyARecord) => {
                console.log("then is triggered");
                console.log("result: ", result);
              })
              .catch((err: any) => console.warn(err));
            console.log(res);
          }}
        >
          Custom Promise: race function
        </button>

        <button
          key="promise-callback-execute-asynchronous"
          onClick={() => {
            let p1 = new CustomPromise(
              (
                resolve: (value: any) => void,
                reject: (reason?: any) => void,
              ) => {
                resolve("ok");
                console.log(111);
              },
            );
            p1.then((v: any) => {
              console.log(222);
            });
            console.log(333);
          }}
        >
          Custom Promise: callback function is execute(Asynchronous)
        </button>
      </div>

      <div>
        <h5>async/await</h5>
        <button
          key="async-return"
          onClick={() => {
            async function main() {
              // 返回值是一个非promise类型的数据
              // return 111
              // 返回值是一个 promise对象
              // return new Promise((resolve, reject) => {
              //     // resolve(222)
              //     reject(222)
              // })
              // 抛出异常
              throw new Error("333");
            }
            let res = main();
            console.log(res);
          }}
        >
          async/await: return value of async
        </button>

        <button
          key="async-await"
          onClick={() => {
            async function main() {
              // 表达式是普通值
              // let val = await 123
              // 表达式是 promise对象
              try {
                let val = await new Promise((resolve, reject) => {
                  // resolve(222)
                  reject(222);
                });
                console.log("await: ", val);
              } catch (error) {
                console.log(error);
              }
            }
            let res = main();
            console.log(res);
          }}
        >
          async/await: await expression
        </button>

        <button
          key="async-await-use"
          onClick={() => {
            // const fs = require("fs")
            // const util = require("util")
            // const myReadFile = util.promisify(fs.readFile)
            // async function readFiles() {
            //     let data1 = await myReadFile("/Users/shengyanxiao/Documents/Cathy/Demo/demo-react/src/practice/generical/resources/file1.js")
            //     let data2 = await myReadFile("/Users/shengyanxiao/Documents/Cathy/Demo/demo-react/src/practice/generical/resources/file2.js")
            //     console.log("content is: " + data1 + data2)
            // }
            // readFiles()
          }}
        >
          async/await: applied - readfiles
        </button>
      </div>

      <div>
        <h5>TS</h5>
        <button
          key="ts-type-interface"
          onClick={() => {
            type Alias = { num: number };
            interface Interface {
              num: number;
            }
            // 接口创建了一个新的名字，可以在其它任何地方使用。 类型别名并不创建新名字—比如，错误信息就不会使用别名。 在下面的示例代码里，在编译器中将鼠标悬停在 interfaced上，显示它返回的是 Interface，但悬停在 aliased上时，显示的却是对象字面量类型
            function aliased(arg: Alias): Alias {
              return {
                num: 1,
              };
            }
            function interfaced(arg: Interface): Interface {
              return {
                num: 1,
              };
            }
          }}
        >
          TS: Interface vs Type
        </button>

        <button
          key="ts-discriminated-unions"
          onClick={() => {
            // 可辨识联合（Discriminated Unions）
            // 3个要素
            interface Square {
              kind: "square"; // 1. 具有普通的单例类型属性 - 可辨识的特征或 标签
              size: number;
            }
            interface Rectangle {
              kind: "rectangle"; // 可辨识的特征或 标签
              width: number;
              height: number;
            }
            interface Circle {
              kind: "circle"; // 可辨识的特征或 标签
              radius: number;
            }
            interface Triangle {
              kind: "triangle"; // 可辨识的特征或 标签
              width: number;
            }
            type Shape = Square | Rectangle | Circle | Triangle; // 2. 一个类型别名包含了那些类型的联合— 联合
            function area(s: Shape) {
              switch (
                s.kind // 3. 此属性上的类型保护
              ) {
                case "square":
                  return s.size * s.size;
                case "rectangle":
                  return s.height * s.width;
                case "circle":
                  return Math.PI * s.radius ** 2;
              }
            }
            console.log(
              area({
                kind: "triangle",
                width: 1,
              }),
            );
          }}
        >
          TS: Discriminated Unions
        </button>

        <button
          key="ts-union-types"
          onClick={() => {
            function getLength(val: string | number) {
              // (当TS不确定联合类型的变量具体是什么类型时)只能访问共有属性和方法
              // return val.length // Property 'length' does not exist on type 'string | number'.
            }
          }}
        >
          TS: Union types
        </button>

        <button
          key="ts-index-types"
          onClick={() => {
            // ex: 从对象里选取属性的子集
            // keyof T: 索引类型查询操作符 - 对于任何类型 T， keyof T的结果为 T上已知的公共属性名的联合 (let personProps: keyof Person; // 'name' | 'age')
            // T[K]: 索引访问操作符 - 在这里，类型语法反映了表达式语法。 这意味着 person['name']具有类型 Person['name']
            function pluck<T, K extends keyof T>(o: T, names: K[]): T[K][] {
              return names.map((n) => o[n]);
            }

            interface Person {
              name: string;
              age: number;
            }
            let person: Person = {
              name: "Cathy",
              age: 123,
            };
            let names: string[] = pluck(person, ["name"]);
            console.log(names);
            let ages: number[] = pluck(person, ["age"]);
            console.log(ages);
          }}
        >
          TS: Index types
        </button>

        <button
          key="ts-enum"
          onClick={() => {
            enum str {
              A,
              B,
              C,
              D,
            }
            type strUnion = keyof typeof str;
          }}
        >
          TS: Enum
        </button>

        <button
          key="ts-generic"
          onClick={() => {
            function identity<T>(args: T): T {
              return args;
            }

            function loggingIdentity<T>(args: T[]): T[] {
              console.log(args.length);
              return args;
            }

            // 泛型函数的类型:
            let myIdentity: <T>(arg: T) => T = identity;
            // 使用带有调用签名的对象字面量来定义泛型函数:
            let myIdentity1: { <T>(arg: T): T } = identity;
            // 把对象字面量拿出来作为一个接口:
            interface GenericIdentityFn {
              <T>(arg: T): T;
            }
            let myIdentity2: GenericIdentityFn = identity;

            // 可能想把泛型参数当作整个接口的一个参数。 这样我们就能清楚的知道使用的具体是哪个泛型类型（比如： Dictionary<string>而不只是Dictionary）。 这样接口里的其它成员也能知道这个参数的类型了
            interface GenericIdentityFn2<T> {
              (arg: T): T;
            }
            let myIdentity3: GenericIdentityFn2<number> = identity;

            // 泛型约束
            // 定义一个接口来描述约束条件, 使用这个接口和extends关键字来实现约束
            interface Lengthwise {
              length: number;
            }

            function loggingIdentity1<T extends Lengthwise>(args: T): T {
              console.log(args.length);
              return args;
            }

            // 在泛型约束中使用类型参数
            function getProperty<T, K extends keyof T>(obj: T, key: K) {
              return obj[key];
            }

            let x = { a: 1, b: 2, c: 3, d: 4 };

            getProperty(x, "a"); // okay
            // getProperty(x, "m"); // error: Argument of type 'm' isn't assignable to 'a' | 'b' | 'c' | 'd'.
          }}
        >
          TS: Generic
        </button>
      </div>
    </>
  );
}

export default Test;
