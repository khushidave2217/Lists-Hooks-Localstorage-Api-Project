import { useState } from 'react';
import './App.css';
import Listpractical1 from './Listpractical1';
import Listpractical2 from './Listpractical2';
import Hooks from './Hooks';
import Hooks2 from './Hooks2';
import { API1, ThemeProvider } from './API1';
import { AuthProvider } from "./AuthContext";

import Navbar from "./Navbar";
import Home_main from './Home_main'; // add extension to avoid error
import Uselector from './Uselector';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <AuthProvider>
        <Navbar />
      </AuthProvider>

      <ThemeProvider>
        <Home_main />
        <Listpractical1 />
        <Listpractical2/>
        <Hooks />
        <Hooks2 />
      </ThemeProvider>
      <Uselector />
    </div>
  );
}

export default App;
