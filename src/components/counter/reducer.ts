import { DECREMENT, INCREMENT } from "./actionTypes";

const countReducer = (
  state: { [key: string]: any } = { count: 0 },
  action: { [key: string]: any },
) => {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + action.payload.count };
    case DECREMENT:
      return { count: state.count - action.payload.count };
    default:
      return state;
  }
};

export default countReducer;
