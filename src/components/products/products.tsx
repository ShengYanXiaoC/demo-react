import { useEffect } from "react";
import { cacheImage, cleanOldCache } from "../../utils/cache/cache-imgs";
import data from "./data.json";
import "./styles.scss";

// Type declaration for Network Information API
// Added type declarations for the Network Information API properties (connection, mozConnection, webkitConnection) on the global Navigator interface, since these are experimental browser APIs not included in TypeScript's default Navigator type.
declare global {
  interface Navigator {
    connection?: {
      effectiveType: string;
      saveData: boolean;
    };
    mozConnection?: Navigator["connection"];
    webkitConnection?: Navigator["connection"];
  }
}

function ProductsComponent() {
  // 考虑屏幕宽度,DPR(设备像素比), 计算实际需要的图片宽度
  const calculateOptimalImageWidth = () => {
    // 获取设备像素比,默认为 1
    const dpr = window.devicePixelRatio || 1;
    // 获取视口宽度,限制最大值避免过大
    const viewportWidth = Math.min(window.innerWidth, 1024);
    // 计算实际需要的物理像素宽度
    const physicalWidth = Math.ceil(viewportWidth * dpr);
    return physicalWidth / 2; // 在当前页面, 图片只占一半大小
  };

  // 根据用户的网络状况动态调整图片质量
  const getImageQuality = () => {
    // 检测 Network Information API 支持
    const connection =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;

    if (!connection) return 80; // 默认质量

    // 用户开启了流量节省模式
    if (connection.saveData) {
      console.log("用户开启省流模式,降低图片质量");
      return 40;
    }

    // 根据网络类型调整质量
    const effectiveType = connection.effectiveType;

    const qualityMap: { [key: string]: number } = {
      "slow-2g": 30,
      "2g": 30,
      "3g": 60,
      "4g": 80,
      "5g": 90,
    };

    return qualityMap[effectiveType] || 80;
  };

  useEffect(() => {
    const lazyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.classList.contains("loaded")) {
              return;
            }

            //   const imageUrl = new URL(imageElement.dataset.src);
            //   imageUrl.searchParams.set('w', width);
            //   imageUrl.searchParams.set('q', quality);
            //   imageElement.src = imageUrl.toString();

            const imgSrc = `${img.dataset.src}&w=${calculateOptimalImageWidth()}&q=${getImageQuality()}`; // 需要API支持 q 参数
            // 开始加载真实图片
            // img.src = imgSrc;
            cacheImage(imgSrc).then((resp) => {
              resp.blob().then((blob) => {
                img.src = URL.createObjectURL(blob);
              });
            });

            // 加载完成后停止观察
            img.onload = () => {
              console.log(`${window.location.pathname}: img loaded`);
              img.classList.add("loaded");
              lazyObserver.unobserve(img);
            };
          }
        });
      },
      {
        // 关键参数:提前 200px 触发
        rootMargin: "200px 0px", // rootMargin: 根周围的边距, 其值可以类似于CSS margin属性(上 右 下 左), 值可以是百分比
      },
    );

    document.querySelectorAll("img[data-src]").forEach((img) => {
      // 检测 API 支持情况
      if ("IntersectionObserver" in window) {
        lazyObserver.observe(img);
      } else {
        // 降级到原生懒加载
        (img as HTMLImageElement).loading = "lazy";
        (img as HTMLImageElement).src = (img as HTMLElement).dataset.src!;
      }
    });

    // 定期清理
    const cacheInterval = setInterval(cleanOldCache, 5 * 60 * 1000); // 每 5 分钟检查一次
    return () => {
      clearInterval(cacheInterval);
    };
  }, []);

  return (
    <div className="products">
      {data.map((resp) => {
        return (
          <div className="card">
            <img data-src={resp.src} className="lazy" alt={resp.alt} />
            <p>{`Products: ${resp.alt}`}</p>
          </div>
        );
      })}

      {data.map((resp) => {
        return (
          <div className="card">
            <img data-src={resp.src} className="lazy" alt={resp.alt} />
            <p>{`Products: ${resp.alt}`}</p>
          </div>
        );
      })}
    </div>
  );
}

export default ProductsComponent;
