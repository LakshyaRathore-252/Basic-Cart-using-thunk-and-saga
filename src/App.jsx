import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Cart from "./components/Cart";

const App = () => {
  const [activePage, setActivePage] = useState("home"); // "home" or "cart"

  return (
    <div>
      {/* Pass state handler to header */}
      <Header setActivePage={setActivePage} />

      {activePage === "home" && <Home />}
      {activePage === "cart" && <Cart />}
    </div>
  );
};

export default App;
