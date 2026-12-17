import React, {createContext, useState, useContext} from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const setToCart = (newItem) => {
    setCart((p) => {
      const existingItemIndex = p.findIndex(item => item.id == newItem.id);

      if (existingItemIndex > -1) {
        const updatedCart = [...p];
        updatedCart[existingItemIndex].quantity = Number(newItem.quantity);
        return updatedCart;
      }
      return [...p, { ...newItem, quantity: Number(newItem.quantity) }];
    });
  };

  const getItemQuantity = (id) => {
    const item = cart.find(i => i.id == id);
    return item ? item.quantity : 0;
  };

  const removeFromCart = (id) => {
    setCart((p) => p.filter(item => item.id != id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, setToCart, getItemQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
    return useContext(CartContext);
};