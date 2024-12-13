import React from "react";
import "./Modal.css";

const Modal = ({ imageSrc, onClose }) => {
  return (
    <div className={`modal ${imageSrc ? "visible" : ""}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={imageSrc} alt="Claims" />
        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
