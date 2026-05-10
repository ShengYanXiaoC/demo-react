import { combineReducers } from "redux";
import countReducer from "../components/counter/reducer";
import loginReducer from "../components/login/reducer";

const reducer = combineReducers({
  countReducer,
  loginReducer,
});

export default reducer;
