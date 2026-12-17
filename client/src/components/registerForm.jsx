import React, { useState, useRef } from "react";
import { registerRequest } from "../api/authApi.jsx";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    pharmacyName: "",
    pharmacistName: "",
    address: "",
    phone: "",
    password: "",
    passwordAgain:"",
    GLN: ""
  });

  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  const [safePasswordError, setSafePasswordError] = useState("");
  const passwordIsSafe = useRef(false);

  const [repeatPasswordError, setRepeatPasswordError] = useState("");
  const repeatedPassword = useRef(false);

  const [isLoading, setIsLoading] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedCredentials = {
    ...credentials,
    [name]: value
    };
    setCredentials(updatedCredentials);
    if(name == "password") checkSafePassword(value);
    if(name == "password" || name == "passwordAgain") checkRepeatedPassword(updatedCredentials.password,value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emptyField = Object.keys(credentials).find(key => !credentials[key].trim());

    if(emptyField) {setError("Lütfen bütün alanları doldurun!"); return;}
    else if(!passwordIsSafe.current) {setSafePasswordError("Lütfen güvenli bir şifre seçin!"); return;}
    else if(!repeatedPassword.current) {setRepeatPasswordError("Lütfen şifreyi doğru bir şekilde tekrarlayın!"); return;}

    setError(""); 
    try {
      setIsLoading(true);
      const data = await registerRequest(credentials);
      setSuccess(data.message);
    } catch (err) {
      setError(err.message);
    }
    finally {
        setIsLoading(false);
    }
  };

  const checkSafePassword = (pass) =>{
        passwordIsSafe.current = false;
        if(pass.length < 8) setSafePasswordError("Şifreniz en az 8 karakter uzunluğunda olmalı");
        else if(!/[A-Z]/.test(pass)) setSafePasswordError("Şifreniz büyük harf içermeli");
        else if(!/[a-z]/.test(pass)) setSafePasswordError("Şifreniz küçük harf içermeli");
        else { setSafePasswordError(""); passwordIsSafe.current = true;}
  }

    const checkRepeatedPassword = (pass,repeatPass) =>{
        repeatedPassword.current = false;
        if(pass != repeatPass) setRepeatPasswordError("Şifreler aynı değil")
        else{setRepeatPasswordError(""), repeatedPassword.current = true;}
  }

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Eczane Paneli Kayıt</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
        <div className="input-group">
          <label>E-posta</label>
          <input
            type="email"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            required
            onInvalid= {(e) => setError("Lütfen geçerli bir mail giriniz.")}
            maxLength={100}
          />
        </div>

        <div className="input-group">
          <label>Eczane İsmi</label>
          <input
            type="string"
            name="pharmacyName"
            value={credentials.pharmacyName}
            onChange={handleChange}
            maxLength={100}

          />
        </div>

        <div className="input-group">
          <label>Eczane Sahibi İsmi</label>
          <input
            type="string"
            name="pharmacistName"
            value={credentials.pharmacistName}
            onChange={handleChange}
            maxLength={100}
          />
        </div>

        <div className="input-group">
          <label>GLN</label>
          <input
            type="string"
            name="GLN"
            value={credentials.GLN}
            placeholder="XXXXXXXXXXXXX"
            pattern="[0-9]{13}"
            onChange={handleChange}
            onInvalid={(e) => setError("Lütfen 13 haneli bir numara giriniz")}
            required
            maxLength={13}
            length = {13}

          />
        </div>


        <div className="input-group">
          <label>Adres</label>
          <input
            type="address"
            name="address"
            value={credentials.address}
            onChange={handleChange}
            maxLength={100}

          />
        </div>


        <div className="input-group">
          <label>Telefon Numarası</label>
          <input
            type="phone"
            name="phone"
            value={credentials.phone}
            placeholder="05XXXXXXXXX"
            pattern="0[0-9]{10}"
            onChange={handleChange}
            onInvalid={(e) => setError("Lütfen 0 ile başlayan 11 haneli geçerli bir telefon numarası giriniz")}
            required
            maxLength={11}

          />
        </div>

        {safePasswordError && <p style={{ color: "red" }}>{safePasswordError}</p>}
        <div className="input-group">
          <label>Şifre</label>
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={(e) => {
                handleChange(e);
            }}
            placeholder="******"
            maxLength={100}
          />
        </div>

        {repeatPasswordError && <p style={{ color: "red" }}>{repeatPasswordError}</p>}
        <div className="input-group">
          <label>Şifre Tekrar</label>
          <input
            type="password"
            name="passwordAgain"
            value={credentials.passwordAgain}
            onChange={(e) => {
                handleChange(e);
            }}
            placeholder="******"
            maxLength={100}

          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? <span className="spinner"></span> : "Kayıt Başvurusu Oluştur"}
        </button>
      </form>
    </div>
  );
};

export default Login;