import React, {useState} from "react";
import {login} from "../api/authApi.jsx";
import {useNavigate} from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({
      ...credentials,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    setIsLoading(true);
    e.preventDefault();

    
    setError(""); 
    try {
      const emptyField = Object.keys(credentials).find(key => !credentials[key].trim());
      if(emptyField){setError("Lütfen bütün alanları doldurun!"); return;}
      const data = await login(credentials);
      console.log("Giriş başarılı:", data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
    finally{
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Eczane Paneli Giriş</h2>
        {error && <p style={{color: "red"}}>{error}</p>}
        <div className="input-group">
          <label>E-posta</label>
          <input
            type="text"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            maxLength={100}
          />
        </div>

        <div className="input-group">
          <label>Şifre</label>
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="******"
            maxLength={100}
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? <span className="spinner"></span> : "Giriş Yap"}
        </button>
      </form>
    </div>
  );
};

export default Login;