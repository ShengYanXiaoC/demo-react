import { connect } from "react-redux";
import Counter from "./component";
import { decrementCount, incrementCount } from "../actions";

const mapStateToProps = (state: { [key: string]: any }) => {
  return {
    count: state.countReducer.count,
  };
};

const mapDispatchToProps = (dispatch: Function) => {
  return {
    onIncrementBtnClicked: (count: number) => dispatch(incrementCount(count)),
    onDecrementBtnClicked: (count: number) => dispatch(decrementCount(count)),
  };
};

const CounterContainer = connect(mapStateToProps, mapDispatchToProps)(Counter); // 可以使用 useSelector、useDispatch替代
export default CounterContainer;
