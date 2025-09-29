import React, { useContext } from "react";
import { API1 } from "./API1";   


const Home_main = () => {
  const { theme } = useContext(API1);

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        background: theme === "light" ? "#fff" : "#111",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h1>Welcome Home</h1>
      <p>Current Theme: {theme}</p>
    </div>
  );
};

export default Home_main;
