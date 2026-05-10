import { LOGIN } from "./actionTypes";

export const loginUser = (username: string, password: string) => {
  return {
    type: LOGIN,
    username,
    password,
    isLogin: true,
  };
};
