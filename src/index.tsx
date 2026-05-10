import React, { Profiler } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./resources/fonts-style.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

var root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    {/* <Profiler id="app" onRender={onRender}> */}
    <App />
    {/* </Profiler> */}
  </React.StrictMode>,
);

function onRender(
  id: string,
  phase: string,
  actualDuration: number,
  baseDuration: number,
  startTime: number,
  commitTime: number,
) {
  console.log(
    `id: ${id}, phase: ${phase}, actualDuration: ${actualDuration}, baseDuration: ${baseDuration}, startTime: ${startTime}, commitTime: ${commitTime}`,
  );
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
