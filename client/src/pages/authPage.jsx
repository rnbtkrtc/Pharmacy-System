import React, { useState } from "react";
import Login from "../components/loginForm.jsx";
import Register from "../components/registerForm.jsx";
import "./authPage.css"


const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="auth-outside">
      <div className="auth-main">
        <div className="tab-header">
          <button 
            className={activeTab == "login" ? "active" : ""} 
            onClick={() => setActiveTab("login")}>
            Giriş Yap
          </button>
          <button 
            className={activeTab == "register" ? "active" : ""} 
            onClick={() => setActiveTab("register")}>
            Kayıt Ol
          </button>
        </div>

        <div className="auth-content">
          {activeTab == "login" ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;