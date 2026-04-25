import React, { createContext, useContext, useReducer } from 'react';
import type { Product } from '../data/products';

interface CartItem {
  product: Product;
  quantity: number;
}

type State = {
  items: CartItem[];
};

type Action =
  | { type: 'ADD'; product: Product }
  | { type: 'REMOVE'; productId: string }
  | { type: 'CLEAR' }
  | { type: 'INCREMENT'; productId: string }
  | { type: 'DECREMENT'; productId: string };

const CartContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
  cartCount: number;
  cartTotal: number;
}>({
  state: { items: [] },
  dispatch: () => null,
  cartCount: 0,
  cartTotal: 0
});

function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(item => item.product.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map(item =>
            item.product.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        };
      }
      return { items: [...state.items, { product: action.product, quantity: 1 }] };
    }
    case 'REMOVE':
      return { items: state.items.filter(item => item.product.id !== action.productId) };
    case 'INCREMENT':
      return {
        items: state.items.map(item =>
          item.product.id === action.productId ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    case 'DECREMENT':
      return {
        items: state.items
          .map(item =>
            item.product.id === action.productId ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
          )
          .filter(item => item.quantity > 0)
      };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const cartCount = state.items.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = state.items.reduce((total, item) => total + item.quantity * item.product.price, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
