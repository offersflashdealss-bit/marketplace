import React from 'react';
import type { Decorator } from '@storybook/react';

// Mock CartContext for Storybook
const MockCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const mockCartContext = {
    cart: null,
    isLoading: false,
    error: null,
    addToCart: async () => {
      console.log('Mock: addToCart called');
    },
    updateCartItem: async () => {
      console.log('Mock: updateCartItem called');
    },
    removeCartItem: async () => {
      console.log('Mock: removeCartItem called');
    },
    clearCart: () => {
      console.log('Mock: clearCart called');
    },
    getCartTotal: () => 0,
    getCartItemCount: () => 0,
  };

  // Create a mock context value
  const CartContext = React.createContext(mockCartContext);

  return (
    <CartContext.Provider value={mockCartContext}>
      {children}
    </CartContext.Provider>
  );
};

export const withCartProvider: Decorator = (Story) => (
  <MockCartProvider>
    <Story />
  </MockCartProvider>
);