import { useEffect, useRef } from "react";
import React from "react";

type ChildComponentHandle = {
  sayHello: () => void;
};

function EXUseRef() {
  const inputRef = useRef<HTMLInputElement>(null);
  const childRef = useRef<ChildComponentHandle>(null);
  const errorRef = useRef<ErrorBoundary>(null);

  useEffect(() => {
    inputRef.current?.focus();
    childRef.current?.sayHello();
    errorRef.current?.testRef();
  }, []);

  return (
    <>
      <h1>Example: useRef</h1>
      <input ref={inputRef}></input>
      <ChildComponent ref={childRef} />
      <ErrorBoundary ref={errorRef} />
    </>
  );
}

export default EXUseRef;

// 如果你需要让父组件通过 ref 获取函数组件内部的某个 DOM 元素或一组方法，可以使用以下方式：
// forwardRef：将 ref 转发到函数组件内部的 DOM 元素。
// useImperativeHandle：配合 forwardRef，自定义暴露给父组件的值（如方法或属性）
const ChildComponent = React.forwardRef<ChildComponentHandle>((props, ref) => {
  const sayHello = () => {
    console.log("Hello from Child");
  };

  // Optionally expose methods via ref
  React.useImperativeHandle(ref, () => ({
    sayHello,
  }));

  return <div>Child Component</div>;
});

interface Props {
  children?: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error | null) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      error,
      errorInfo,
    });
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  testRef() {
    console.log("Test Ref is triggered");
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
