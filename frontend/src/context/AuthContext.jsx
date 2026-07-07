import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("foodieUser");
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (savedUser && loggedIn === "true") {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem("foodieUser", JSON.stringify(userData));
    localStorage.setItem("isLoggedIn", "true");

    setUser(userData);

    toast.success(`Welcome ${userData.name}! 🎉`);
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");

    setUser(null);

    toast.info("Logged out successfully 👋");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}