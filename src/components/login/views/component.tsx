import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.scss";

interface Props {
  loginUser: Function;
}

function Login({ loginUser }: Props) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleParent = () => console.log("Parent");
  const handleChild = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Child");
    e.stopPropagation(); // 阻止冒泡
  };

  const disableSignin = username.length < 0 || password.length < 0;

  function _inputsInfo() {
    return [
      {
        type: "username",
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setUsername(e.target.value),
      },
      {
        type: "password",
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setPassword(e.target.value),
      },
    ];
  }

  return (
    <>
      <img src="https://img.tukuppt.com/bg_grid/00/06/83/vR0Clz0XM8.jpg!/fh/350"></img>
      <h1>Login</h1>

      {_inputsInfo().map((val) => {
        return (
          <>
            <input
              key={val.type}
              placeholder={val.type + Math.random()}
              onChange={val.onChange}
            />
            <br />
          </>
        );
      })}

      <div
        className={disableSignin ? "signin-btn-disable" : "signin-btn"}
        onClick={() =>
          !disableSignin && loginUser(username, password) && navigate("home")
        }
      >
        Sign In
      </div>

      <button onClick={() => navigate("example")}>Example</button>

      <button onClick={() => navigate("test")}>Test</button>

      <div onClick={handleParent}>
        <button onClick={handleChild}>Click</button>
      </div>
    </>
  );
}

export default Login;
