// component(渲染UI) -> action（定义用户操作动作） -> reducer(处理action动作) -> store（处理reducer绑定state和dispatch） -> component（用connect绑定component、用Provider重新渲染UI） -> ...

interface Props {
  count: number;
  onIncrementBtnClicked: Function;
  onDecrementBtnClicked: Function;
}

function Counter(props: Props) {
  return (
    <>
      <div onClick={() => props.onIncrementBtnClicked(2)}>Increment</div>
      <div onClick={() => props.onDecrementBtnClicked(2)}>Decrement</div>
      <p>{`Count is : ${props.count}`}</p>
    </>
  );
}

export default Counter;
