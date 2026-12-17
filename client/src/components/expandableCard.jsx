import React, { useState } from "react";
import "./expandableCard.css";

const ExpendableCard = ({title, subtitle, details = [], isExpandable, actions = [], globalLoading}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCardClick = () => {
    if (isExpandable) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className={`generic-card ${isExpanded ? "active" : ""} ${isExpandable ? "can-expand" : ""}`}>
      <div className="card-main" onClick={handleCardClick}>
        <div className="card-info">
          <h3>{title}</h3>
          {subtitle && <div className="card-subtitle">{subtitle}</div>}
        </div>
        
        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          {actions.map((action, index) => (
            <button 
              key={index}
              disabled={action.isLoading || globalLoading}  // biri loading olurken diğer butonlar da disable olsun diye
              className={action.className} 
              onClick={() => action.onClick()}
            >
              {action.isLoading ? <span className="spinner"></span> : action.label}
            </button>
          ))}
        </div>
      </div>

      {isExpandable && isExpanded && (
        <div className="card-details">
          <div className="details-grid">
            {details.map((detail, index) => (
              <div className="detail-group" key={index}>
                <label>{detail.label}</label>
                <span>{detail.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpendableCard;