import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserProfile from "./example/ex-use-reducer";
import EXUseRef from "./example/ex-use-ref";
import EXUseMemo from "./example/ex-use-memo";
import { Provider } from "react-redux";
import store from "./store";
import { getLCP } from "web-vitals";
import "./styles/common.scss";

// 配合 React Router 时，可以实现路由级别的懒加载
const LoginContainer = lazy(() => import("./components/login/views/container"));
const Counter = lazy(() => import("./example/ex-set-state"));
// import Test from './practice/algorithm/test.component';
const Test = lazy(() => import("./practice/generical/test.component"));

const HomeComponent = lazy(() => import("./components/home/home"));
const DashboardComponent = lazy(
  () => import("./components/dashboard/dashboard"),
);
const AccountComponent = lazy(() => import("./components/account/accounts"));
const ProductsComponent = lazy(() => import("./components/products/products"));
const ProfileComponent = lazy(() => import("./components/profile"));

function App() {
  const emitUpdate = () => {
    console.log("sw: emit update...");
    // Display a confirmation box
    const userResponse = window.confirm("Do you want to proceed?");
    if (userResponse) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        reg?.waiting?.postMessage("skipWaiting"); // 通过 reg.waiting 向 等待中的 SW 发消息
      });
    } else {
      console.log("sw: User clicked Cancel!");
    }
  };

  useEffect(() => {
    // 注册一个 Service Worker
    if ("serviceWorker" in navigator) {
      const registerSW = async () => {
        try {
          const registration = await navigator.serviceWorker.register("/sw.js");
          console.log(
            "sw: Service Worker注册成功, 作用域: ",
            registration.scope,
          );

          // 缓存更新
          let refreshing = false; // flag 避免无限刷新
          // sw文件更新后, controllerchange事件被触发
          navigator.serviceWorker.addEventListener("controllerchange", () => {
            console.log("sw: controllerchange");
            if (!refreshing) {
              refreshing = true;
              window.location.reload(); // 自动刷新页面
            }
          });

          if (registration.waiting) {
            emitUpdate();
            return;
          }

          // 浏览器检测到存在新的（不同的）SW 时，安装并让它等待，同时触发 updatefound 事件
          registration.onupdatefound = () => {
            const installingWorker = registration.installing;
            if (installingWorker) {
              installingWorker.onstatechange = () => {
                if (installingWorker.state === "installed") {
                  emitUpdate();
                }
              };
            }
          };
        } catch (err) {
          console.error("Service Worker 注册失败: ", err);
        }
      };
      registerSW();
    }

    console.log("LCP measure:");
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        console.log("LCP candidate:", entry.startTime, entry);
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });

    // Measure and log LCP as soon as it's available.
    // getLCP(console.log);
  }, []);

  return (
    <BrowserRouter>
      <Provider store={store}>
        <Suspense fallback={<div>Loading page...</div>}>
          <Routes>
            <Route path="/" element={<LoginContainer />} />
            <Route path="example" element={<Counter />} />
            {/* <Route path='test' element={<Test />} /> */}
            <Route path="test" element={<EXUseRef />} />

            <Route path="home" element={<HomeComponent />}>
              <Route index element={<DashboardComponent />} />
              <Route path="account" element={<AccountComponent />} />
              <Route path="products" element={<ProductsComponent />} />
              <Route path="profile" element={<ProfileComponent />} />
            </Route>
          </Routes>
        </Suspense>
      </Provider>
    </BrowserRouter>
  );
}

export default App;
