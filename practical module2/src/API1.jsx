import React, { createContext, useState } from "react";

// Context create
export const API1 = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  // toggle function
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <API1.Provider value={{ theme, toggleTheme }}>
      {children}
    </API1.Provider>
  );
};
