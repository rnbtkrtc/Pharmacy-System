import React from "react";
import "./popup.css"

const Popup = ({title, isOpen, onClose, onConfirm, children, confirmText = "Kaydet", cancelText = "İptal", isLoading = false }) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="popup-toppart">
          <h3>{title}</h3>
          <button className="close-x" onClick={onClose}>x</button>
        </div>
        
        <div className="popup-body">
          {children}
        </div>

        <div className="popup-bottompart">
          <button className="btn-cancel" onClick={onClose} disabled={isLoading}>
            {cancelText}
          </button>
          <button className="btn-confirm" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? <span className="spinner"></span> : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popup;