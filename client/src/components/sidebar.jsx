import React, {useEffect, useState, lazy} from "react";
import {NavLink, useNavigate} from "react-router-dom";
import {getModules} from "../api/sidebarFetch";
import {jwtDecode} from "jwt-decode";

import "./sidebar.css"

const Sidebar = () => {
    const [menuItems, setMenuItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const loadMenu = async () => {
            try {
                const data = await getModules();
                setMenuItems(data);
            } catch (err) {
                navigate("/login");
            }
        };

        loadMenu();
    },[]);

    const token = localStorage.getItem("token");
    let name;
    try{
        name = jwtDecode(token).name;
    }
    catch{}

    return (
        <aside className="sidebar-container">
            <h2 className= "user-name">{name}</h2>
            <nav className="sidebar-nav">
                {menuItems.map((item, index) => (
                    <NavLink 
                        key={index} 
                        to={item.path} 
                        className={"menu-item"}>
                        <span className="menu-title">{item.title}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-logout">
                <button onClick={() => {
                    localStorage.removeItem("token");
                    window.dispatchEvent(new Event("auth-change"));
                    navigate("/login");
                }}>
                    Çıkış Yap
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;