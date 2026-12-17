import "./colorsVars.css"
import {useEffect, useState, lazy, Suspense} from "react"
import Sidebar from "./components/sidebar.jsx"
import {Routes, Route, Navigate, Outlet } from "react-router-dom";
import AuthPage from "./pages/authPage.jsx"
import {jwtDecode} from "jwt-decode";
import OrderPage from "./pages/ordersPage.jsx";
import PharmacyMedicinePage from "./pages/medicineBuyPage.jsx";
import {CartProvider} from "./context/cartContext.jsx";
import CartPage from "./pages/cartPage.jsx";
import AdminMedicinePage from "./pages/adminMedicinePage.jsx";
import CampaignPage from "./pages/campaignsPage.jsx";
import StatisticsPage from "./pages/statsPage.jsx";
import PharmacyPage from "./pages/pharmacyPage.jsx"



const WithSidebar = () => (
  <div style={{display: "flex"}}>
    <Sidebar />
    <main style={{flex:1}}>
      <Outlet /> 
    </main>
  </div>
);



function App() {

  const token = localStorage.getItem("token");
  const isAuth = !!token;
    
  let isAdmin = false;
  if (token) {
    try {
      const decoded = jwtDecode(token);
      isAdmin = decoded.role == "admin";
    } catch{}
  }

  const [sync, setSync] = useState(0);
  useEffect(() => {
    const handleSync = () => setSync(p => p + 1);
    window.addEventListener("storage", handleSync);
    window.addEventListener("auth-change", handleSync);
    return () => {
      window.removeEventListener("storage", handleSync);
      window.removeEventListener("auth-change", handleSync);
    };
  },[]);




  return (
    <CartProvider>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route 
          path="/" 
          element={isAuth ? <WithSidebar /> : <Navigate to="/login" />}>
          <Route index element={isAdmin ? <Navigate to="/admin/users" replace /> : <Navigate to="/pharmacy/medicine" replace />} />
          {isAdmin && (<>
            <Route path="/admin/users" element={<PharmacyPage />} />
            <Route path="/admin/medicine" element={<AdminMedicinePage />} />
            <Route path="/admin/orders" element={<OrderPage forAdmin={true} />} />
            <Route path="/admin/campaigns" element={<CampaignPage />} />
            <Route path="/admin/stats" element={<StatisticsPage />} />
            </>
          )}

          <Route path="/pharmacy/medicine" element={<PharmacyMedicinePage />} />
          <Route path="/pharmacy/orders" element={<OrderPage forAdmin={false} />} />
          <Route path="/pharmacy/cart" element={<CartPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </CartProvider>
  );
}

export default App