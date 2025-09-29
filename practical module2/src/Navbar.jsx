import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      {user ? (
        <>
          <span>Welcome, {user.name}!</span>
          <button onClick={logout} style={{ marginLeft: "10px" }}>Logout</button>
        </>
      ) : (
        <>
          <span>You are not logged in</span>
          <button onClick={() => login("John Doe")} style={{ marginLeft: "10px" }}>Login</button>
        </>
      )}
    </div>
  );
};

export default Navbar;
