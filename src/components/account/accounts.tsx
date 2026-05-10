import small from "../../resources/imgs/small.webp";
import medium from "../../resources/imgs/medium.webp";
import large from "../../resources/imgs/large.webp";
import "./styles.scss";
import { useEffect, useState } from "react";
import Modal from "../../basic-components/modal/modal";
import { useLocation } from "react-router-dom";

function AccountComponent() {
  const location = useLocation();

  const [showFullImage, setShowFullImage] = useState(false);

  useEffect(() => {
    console.log("account location state is ", location.state);

    return () => {
      console.log("account, will unmount");
    };
  }, []);

  const showImgInFullScreen = () => {
    setShowFullImage(true);

    const imgW = window.innerWidth * 0.8;
    const imgUrl = `https://artic-web.imgix.net/08c28784-4491-4a62-b8b2-adba99d1438e/J4010-int-Press300ppi%2C3000px%2CsRGB%2CJPEG.jpg?rect=0%2C105%2C2250%2C2623&auto=format%2Ccompress&q=80&fit=crop&crop=faces%2Ccenter&w=${imgW}`;
    const fullImg = new Image();
    fullImg.src = imgUrl;
    fullImg.onload = () => {
      (document.querySelector(".full-img") as HTMLImageElement).src = imgUrl;
    };
  };

  return (
    <div className="account">
      {/* {
            Array.from({
                length: 20,
            }, () => Math.random()).map((val) => <p>{`Accounts: ${val}`}</p>
            )
        } */}

      {showFullImage ? (
        <Modal visible={showFullImage} onClose={() => setShowFullImage(false)}>
          <img
            className="full-img"
            style={{ width: "100%" }}
            src="https://artic-web.imgix.net/08c28784-4491-4a62-b8b2-adba99d1438e/J4010-int-Press300ppi%2C3000px%2CsRGB%2CJPEG.jpg?rect=0%2C105%2C2250%2C2623&auto=format%2Ccompress&q=80&fit=crop&crop=faces%2Ccenter&w=100"
            alt="响应式图片示例"
          ></img>
        </Modal>
      ) : null}

      <div className="account-card">
        {/* srcset属性用于指定一组图像源，以及每个图像源对应的宽度描述符（w）或者像素密度描述符（x） */}
        {/* sizes属性的值是一个逗号分隔的列表，每个部分由两部分组成：媒体条件和图像宽度值 */}
        {/* 基于像素密度（x）的用法 <img src="image-1x.jpg" srcset="image-1x.jpg 1x, image-2x.jpg 2x, image-3x.jpg 3x" alt="示例图片"> */}
        {/* 基于宽度（w）的用法 */}
        <img
          srcSet={`${small} 300w, ${medium} 600w, ${large} 900w`}
          sizes="(max-width: 320px) 280px, (max-width: 640px) 580px, 1000px"
          // src属性指定了默认图片，当浏览器不支持srcset属性时就会加载该图片
          src={small}
          alt="响应式图片示例"
        ></img>
        <span>{`Accounts: ${Math.random()}`}</span>
      </div>

      <div className="account-card">
        {/* srcset属性用于指定一组图像源，以及每个图像源对应的宽度描述符（w）或者像素密度描述符（x） */}
        {/* sizes属性的值是一个逗号分隔的列表，每个部分由两部分组成：媒体条件和图像宽度值 */}
        {/* 基于像素密度（x）的用法 <img src="image-1x.jpg" srcset="image-1x.jpg 1x, image-2x.jpg 2x, image-3x.jpg 3x" alt="示例图片"> */}
        {/* 基于宽度（w）的用法 */}
        <img
          srcSet={`${small} 300w, ${medium} 600w, ${large} 900w`}
          sizes="(max-width: 320px) 280px, (max-width: 640px) 580px, 1000px"
          // src属性指定了默认图片，当浏览器不支持srcset属性时就会加载该图片
          src={small}
          alt="响应式图片示例"
        ></img>
        <span>{`Accounts: ${Math.random()}`}</span>
      </div>

      <div className="account-card">
        <img
          className="card-img"
          src="https://artic-web.imgix.net/08c28784-4491-4a62-b8b2-adba99d1438e/J4010-int-Press300ppi%2C3000px%2CsRGB%2CJPEG.jpg?rect=0%2C105%2C2250%2C2623&auto=format%2Ccompress&q=80&fit=crop&crop=faces%2Ccenter&w=100"
          alt="响应式图片示例"
          onClick={showImgInFullScreen}
        ></img>
        <span>{`Accounts: ${Math.random()}`}</span>
      </div>
    </div>
  );
}

export default AccountComponent;
