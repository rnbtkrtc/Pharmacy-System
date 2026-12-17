import React, {useState} from "react";
import ManagementList from "../components/managementList.jsx";
import ExpendableCard from "../components/expandableCard.jsx";
import {useCart} from "../context/cartContext.jsx";
import {addOrder} from "../api/orderApi.jsx";

import "./cartPage.css"

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + (item.price*item.quantity), 0); // buradaki price zaten indirimli olan fiyat

  const handleCheckout = async () => {
    if (cart.length == 0) return;
    setLoading(true);
    try {
      const payload = {
        items: cart.map(item =>({
          medicineId: item.id,
          quantity: item.quantity
        }))
      };
      await addOrder(payload);
      clearCart();
    } catch{} 
    finally {
      setLoading(false);
    }
  };

  const cartItem = (item) => {
    const itemActions = [
      {
        label: "Kaldır",
        className: "btn-delete",
        onClick: () => removeFromCart(item.id)
      }
    ];

  return (
    <ExpendableCard
      key={item.id}
      title={item.name}
      subtitle={`${item.quantity} Adet x ₺${item.price}`}
      isExpandable={true}
      actions={itemActions}
      details={[
        {label: "Toplam:", value: `₺${(item.price*item.quantity).toFixed(2)}`}
        ]}
      />
    );
  };

  return (
    <div className="cart-page">
      <ManagementList
        title="Alışveriş Sepetim"
        items={cart}
        renderItem={cartItem}
        doHaveAdd={false}
        emptyMessage="Sepetiniz şu an boş..."
      />
      {cart.length > 0 && (
        <div className="management-container"> {/* padding için*/}
        <div className="cart-summary-place">
          <div className="total-info">
            <span className="total-label">Genel Toplam:</span>
            <span className="total-value">₺{totalAmount.toFixed(2)}</span>
          </div>
          
          <button 
            className="btn-confirm2" 
            disabled={loading}
            onClick={handleCheckout}
          >
            {loading ? "Onaylanıyor..." : "Siparişi Tamamla"}
          </button>
        </div>
        </div>
      )}
    </div>

  );
};

export default CartPage;