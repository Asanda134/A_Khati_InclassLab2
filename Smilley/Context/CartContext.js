import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [userInfo, setUserInfo] = useState({ name: '', email: '', phone: '' });

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, userInfo, setUserInfo }}
    >
      {children}
    </CartContext.Provider>
  );
}