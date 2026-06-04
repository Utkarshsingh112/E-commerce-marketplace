import React, { createContext, useContext } from 'react';
import { cartStore } from '../stores/CartStore';

const CartContext = createContext(cartStore);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CartContext.Provider value={cartStore}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
