import React, { useState, useEffect, useLayoutEffect } from "react";

function MockLifecycle(props: {}) {
  // const [name, setName] = useState(() => {
  //     console.log('getDerivedStateFromProps');
  // });

  const [name, setName] = useState("test");

  // useEffect 通过依赖响应它的副作用
  useEffect(() => {
    console.log("componentDidMount");

    return () => {
      console.log("componentWillUnmount");
    };
  }, []);

  useEffect(() => {
    console.log("componentWillReceiveProps");
  }, [props]);

  useEffect(() => {
    console.log("componentDidUpdate");
  });

  useLayoutEffect(() => {
    console.log("componentDidUpdate - layout");
  });

  return (
    <div>
      <h1>Mock Lifecycle Component</h1>
      <p>This component simulates a lifecycle for testing purposes.</p>
      <button onClick={() => setName("test 1")}>Mock Lifecycle</button>
    </div>
  );
}

export default MockLifecycle;
