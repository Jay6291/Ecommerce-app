import { createContext, useContext, useState } from "react";

// safer default value
const CartContext = createContext({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQty: () => {},
  cartCount: 0,
});

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // ➕ ADD TO CART
  const addToCart = (product) => {
    if (!product?.id) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: (item.qty || 1) + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // ❌ REMOVE FROM CART
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // ➖ UPDATE QTY
  const updateQty = (id, type) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const qty = item.qty || 1;

        return {
          ...item,
          qty: type === "inc" ? qty + 1 : qty > 1 ? qty - 1 : 1,
        };
      }),
    );
  };

  // 🧮 CART COUNT
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.qty || 1),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// custom hook
export const useCart = () => {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
