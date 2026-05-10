// 缓存名称
const CACHE_NAME = "my-site-cache-v2"; // 版本更新时修改此值
// 需要预缓存的资源列表
const urlsToCache = [
  // '/',
  // '/static/js/bundle.js',
  "/manifest.json",
  "/favicon.ico",
  "/logo192.png",
];

// 安装事件：打开缓存并添加资源 - 预缓存关键资源
self.addEventListener("install", (event) => {
  console.log("sw: install...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("sw: 打开缓存并添加资源");
      return cache.addAll(urlsToCache); // addAll 只认具体URL
    }),
    // .then(self.skipWaiting()) // 强制新 SW 跳过等待
  );
});

// 激活事件：清理旧缓存（可选，但推荐）
self.addEventListener("activate", (event) => {
  console.log("sw: activate...");
  // self.clients.claim(); // 立即控制所有客户端

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("sw: 删除旧缓存：", cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skipWaiting") {
    self.skipWaiting();
  }
});

// fetch事件: 捕获/处理网络请求
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.url.startWith(window.location.origin)) {
    return;
  }

  console.log("sw: fetch... ", req.url);
  event.respondWith(
    // 尝试在缓存中匹配请求
    caches.match(req).then((cachedResp) => {
      // 如果找到缓存，则返回缓存；否则从网络获取
      if (cachedResp) {
        console.log("sw: get from cache: ", cachedResp);
        return cachedResp;
      }

      return fetch(req).then((netResp) => {
        // 检测响应是否有效
        if (
          req.method === "GET" &&
          netResp &&
          netResp.status === 200 &&
          req.url.includes("/static/media/")
        ) {
          // 匹配图片: event.request.url.match(/\.(jpg|jpeg|png|gif|webp)$/i)
          console.log("sw: set to cache: ", req.url);
          // 每次 cache.put() 或 fetch() 后返回的 Response 是一个流，只能被消费一次。如果既要存入缓存，又要返回给页面，必须 .clone()
          const copy = netResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }

        return netResp;
      });

      // 对于不同类型的资源, 可以采用不同的缓存策略(网络优先或缓存优先) - 当前采用的是缓存优先策略
      // 静态资源“缓存优先，网络兜底”，快速返回缓存内容，后台更新缓存；动态数据“网络优先，缓存兜底”，获取最新数据后更新缓存，网络失败时返回缓存数据
    }),
  );
});
