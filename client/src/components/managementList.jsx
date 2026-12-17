import React, {useEffect, useMemo, useState} from "react";
import "./managementList.css";
import {searchFunc} from "../utils/search.jsx"

const ManagementList = ({title, items, doHaveAdd, addText , onAdd, renderItem, emptyMessage, fetched = true, hasSearch = false, getName = () => ""}) => {
 
    const [search, setSearch] = useState("");


    const displayItems = searchFunc(search,items,getName);

 
  return (
    <div className="management-container">
      <div className="top">
        <h2 className="section-title">{title}</h2>
        {doHaveAdd && <div className="btn-add">
          <button className="btn-add-inner" onClick={onAdd}>
            + {addText}
          </button>
        </div>}
      </div>
      { hasSearch && 
        <div className="input-group">
              <input 
                  type="text" 
                  value={search} 
                  onChange={(e) => setSearch( e.target.value)} 
              />
        </div>}

      <div className="card-grid">
        {displayItems.map((item) => renderItem(item))}
      </div>

      {items.length == 0 && (!fetched ? <p className="empty-message">{"Yükleniyor..."}</p> : <p className="empty-message">{emptyMessage}</p>)}
    </div>
  );
};

export default ManagementList;