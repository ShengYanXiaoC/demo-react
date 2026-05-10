import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../modal/modal";

interface Props {
  title?: string;
  showBack?: boolean;
}

const Header = (props: Props) => {
  const navigate = useNavigate();

  const { title, showBack } = props;
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {}, []);

  return (
    <div className="react-header">
      {showBack ? <button onClick={() => navigate("/")}>Back</button> : null}
      {showModal ? (
        <Modal
          visible={showModal}
          title="Privacy"
          footer={<button onClick={() => setShowModal(false)}>Close</button>}
          onClose={() => setShowModal(false)}
        >
          This Privacy Notice (the "Notice") governs how Citigroup Inc. and our
          subsidiaries and affiliated companies (collectively, “Citi,” “we,” or
          “us”) collect, use, and disclose Personal Information (as defined
          below) from and about users (“you”) of this website. We advise you to
          read the Notice in its entirety, including the jurisdiction-specific
          provisions in the appendix to this Notice, which will apply to users
          in certain jurisdictions.
          <br />
          <br />
          <br />
          If you are a California resident, the California Privacy Rights Act
          may give you certain privacy rights related to your Personal
          Information, which are in addition to any rights set forth in this
          Notice. Please read the California Supplemental Provision below for
          additional information.
          <br />
          <br />
          <br />
          Please note that if you are a Citi customer, additional privacy
          notices may apply to you as a customer of a particular Citi business,
          and this Notice does not replace any other privacy notice that may be
          applicable to Personal Information collected or used by Citi through
          that customer relationship with Citi.
        </Modal>
      ) : null}

      <i className="icon-newspaper" onClick={() => setShowModal(true)}></i>
      <p>{title ?? "Welcome"}</p>
    </div>
  );
};

export default Header;
