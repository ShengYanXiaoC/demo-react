import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../basic-components/modal/modal";
import "./styles.scss";
import Header from "../../basic-components/header/header";

function HomeComponent() {
  const navigate = useNavigate();
  const location = useLocation();
  const username = useSelector((state: { [key: string]: any }) => {
    console.log("state: ", state);
    return state.loginReducer.username;
  });

  // dispatch
  // const dispatch = useDispatch()
  // const increaseCounter = useCallback(() => dispatch({ type: 'increase-counter' }), [])

  const [page, setPage] = useState("home");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    console.log("useLayoutEffect...");
    inputRef.current?.focus();
    // navigate("", { replace: true, state: {from: "somevalue"} })
  }, []);

  useEffect(() => {
    console.log("home, location is change : ", location);
    const paths = location.pathname.split("/");
    setPage(paths[paths.length - 1]);
  }, [location.pathname]);

  function _onNavClicked(e: React.MouseEvent<HTMLAnchorElement>, nav: string) {
    console.log("home, _onNavClicked: ", nav);
    if (nav === "home") {
      navigate("/home");
      e.preventDefault();
    }
    if (location.pathname.includes(nav)) {
      // 阻止默认导航行为 // 会触发 Home 组件重新渲染
      e.preventDefault();
    }
  }

  console.log("rendering ... home");
  return (
    <>
      <Header title={page.toLocaleUpperCase()} />

      <div className="react-content">
        {/* <div className="content"> */}
        {/* <input key="home-input" ref={inputRef} placeholder="testing" /> */}
        <Outlet />
        {/* </div> */}
      </div>

      <div className="react-bottom-nav">
        {["dashboard", "account", "products", "profile"].map((val) => {
          return (
            <NavLink
              key={val}
              className={({ isActive }) => (isActive ? "active" : "normal")}
              to={val === "dashboard" ? "/home" : val}
              end
              // to={val === "home" ? "/home" : `/home/${val}`}
              // to={val}
              state={{ page: val }}
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                _onNavClicked(e, val)
              }
            >
              <div className="nav">
                <span className="icon-home"></span>
                {val.toLocaleUpperCase()}
              </div>
            </NavLink>
          );
        })}
      </div>
    </>
  );
}

export default HomeComponent;
