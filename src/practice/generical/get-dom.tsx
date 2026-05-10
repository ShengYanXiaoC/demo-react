import React, { useRef, useEffect, useImperativeHandle, use } from "react";

// 在 React 中, 获取组件对应的 DOM 结构主要是通过 Refs 机制 来实现的
// Refs 是 React 提供的一种方式, 允许我们直接访问 DOM 元素或 React 组件实例

// 1. (函数组件)通过 useRef Hook 可以创建一个可变的 ref 对象, 该对象在组件的整个生命周期内保持不变
// 通过将 ref 对象传递给组件的 DOM 元素, 可以在组件渲染后访问该 DOM 元素的引用
// 这对于需要直接操作 DOM 或获取 DOM 结构的场景非常有用
// 例如, 在组件挂载后获取 DOM 元素的尺寸、位置等信息, 或者在组件卸载时清理某些资源

export default function GetDOMComponent() {
  const domRef = useRef(null);

  useEffect(() => {
    if (domRef.current) {
      console.log("DOM structure:", domRef.current);
    }
  }, []);

  return (
    <div ref={domRef}>
      <h1>Get DOM Component</h1>
      <p>This component retrieves its own DOM structure using a ref.</p>
    </div>
  );
}

// 2. (类组件)可以通过 React.createRef() 创建一个 ref 对象, 并将其赋值给组件的实例属性
// 在 render 方法中, 将该 ref 对象传递给需要访问的 DOM 元素
// 在组件挂载后, 可以通过 this.refName.current 访问该 DOM 元素的引用

// 3. 回调 Refs (动态场景)
// 通过将一个函数作为 ref 属性传递给组件, React 会在组件挂载和卸载时调用该函数
// 该函数接收 DOM 元素作为参数
// 在函数内部可以执行任何需要的操作, 例如存储 DOM 元素的引用或执行其他副作用
// 这种方式适用于需要在组件生命周期内动态获取或更新 DOM 元素引用的场景
// 例如, 在组件挂载时获取 DOM 元素的尺寸或位置, 或者在组件卸载时清理某些资源
function CallbackRefComponent() {
  const setRef = (element: HTMLDivElement) => {
    if (element) {
      console.log("Callback ref DOM structure:", element);
    }
  };

  return (
    <div ref={setRef}>
      <h1>Callback Ref Component</h1>
      <p>
        This component retrieves its own DOM structure using a callback ref.
      </p>
    </div>
  );
}

//4. forwardRef (获取子组件 DOM)
// 在需要获取子组件的 DOM 结构时, 可以使用 React.forwardRef() 创建一个可以接收 ref 的组件
// 通过将 ref 传递给子组件, 父组件可以直接访问子组件的 DOM 元素
// 这种方式适用于需要在父组件中获取子组件的 DOM 结构的场景
// 例如, 在父组件中获取子组件的尺寸或位置, 或者在父组件中执行某些操作时需要访问子组件的 DOM 元素

function ChildComponent(
  props: React.PropsWithChildren<{ forwardedRef: React.Ref<HTMLDivElement> }>,
) {
  return (
    <div ref={props.forwardedRef}>
      <h1>Child Component</h1>
    </div>
  );
}

function ParentComponent() {
  const childRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (childRef.current) {
      console.log("Child component DOM structure:", childRef.current);
    }
  }, []);

  return (
    <div>
      <h1>Parent Component</h1>
      <ChildComponent forwardedRef={childRef} />
    </div>
  );
}

// forwordRef 和 useImperativeHandle (如果需要暴露子组件的某些方法或属性)
// 在需要获取子组件的 DOM 结构并且需要暴露子组件的某些方法或属性时, 可以使用 React.forwardRef() 和 useImperativeHandle() 结合
// 通过将 ref 传递给子组件, 父组件可以直接访问子组件的 DOM 元素
// 同时, 子组件可以使用 useImperativeHandle() 来定义暴露给父组件的方法或属性
// 这种方式适用于需要在父组件中获取子组件的 DOM 结构并且需要暴露子组件的某些方法或属性的场景
// 例如, 在父组件中获取子组件的尺寸或位置, 并且需要在父组件中调用子组件的方法或访问子组件的属性
