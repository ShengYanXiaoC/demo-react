import { ReactNode, use, useEffect } from "react";
import ReactDOM from "react-dom";
import "./styles.scss";

interface Props {
  visible: boolean;
  title?: string;
  footer?: ReactNode;
  onClose: Function;
  children: ReactNode;
}

const Modal = (props: Props) => {
  const { visible, title, footer, onClose, children } = props;

  useEffect(() => {
    // 阻止背景滚动
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [visible]);

  const _onOverlayClicked = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    if (e.target === e.currentTarget && typeof onClose === "function") {
      onClose();
    }
  };

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={_onOverlayClicked}>
      <div className="modal-container">
        {title ? <div className="modal-header">{title}</div> : null}
        <div className="modal-content">{children}</div>
        {footer ? <div className="modal-footer">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
