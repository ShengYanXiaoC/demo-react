import { DECREMENT, INCREMENT } from "./actionTypes";

export const incrementCount = (count: number) => ({
  type: INCREMENT,
  payload: {
    count,
  },
});

export const decrementCount = (count: number) => ({
  type: DECREMENT,
  payload: {
    count,
  },
});
