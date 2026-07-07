import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import CartProvider from "./context/CartContext";
import FavoritesProvider from "./context/FavoritesContext";
import AuthProvider from "./context/AuthContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <App />

          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="colored"
          />
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  </React.StrictMode>
);