import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (restaurant) => {
    const existingItem = cart.find(
      (item) => item._id === restaurant._id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item._id === restaurant._id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );

      toast.success(`Added another ${restaurant.name} 🛒`);
    } else {
      setCart([
        ...cart,
        {
          ...restaurant,
          quantity: 1,
        },
      ]);

      toast.success(`${restaurant.name} added to cart 🛒`);
    }
  };

  const increaseQuantity = (_id) => {
    setCart(
      cart.map((item) =>
        item._id === _id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (_id) => {
    setCart(
      cart
        .map((item) =>
          item._id === _id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (_id) => {
    setCart(cart.filter((item) => item._id !== _id));

    toast.error("Item removed from cart");
  };

  const clearCart = () => {
    setCart([]);

    toast.info("Cart cleared");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}