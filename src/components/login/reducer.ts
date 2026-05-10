import { LOGIN } from "./actionTypes";

const loginReducer = (
  state: { [key: string]: any } = {},
  action: { [key: string]: any },
) => {
  switch (action.type) {
    case LOGIN:
      return { username: action.username, password: action.password };
    default:
      return state;
  }
};

export default loginReducer;
