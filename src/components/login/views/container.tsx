import { connect } from "react-redux";
import { loginUser } from "../actions";
import Login from "./component";

const mapDispatchToProps = (dispatch: Function) => {
  return {
    loginUser: (username: string, password: string) =>
      dispatch(loginUser(username, password)),
  };
};

const LoginContainer = connect(null, mapDispatchToProps)(Login);
export default LoginContainer;
