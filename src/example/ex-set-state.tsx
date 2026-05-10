import { useState } from "react";

function Counter() {
  const [age, setAge] = useState(42);

  // React 会对多个 setState 进行批量处理
  function increment() {
    // setAge(age + 1) // 最终 age 只增加 1，而不是 3, 即 age = 43
    setAge((age) => age + 1); // 使用函数式 setState 可以确保基于最新状态, 即 age = 45
  }

  console.log("rendering...");

  return (
    <>
      <span>{`Your age is ${age}`}</span>
      <button
        onClick={() => {
          increment();
          increment();
          increment();
        }}
      >
        +3
      </button>
    </>
  );
}

export default Counter;
