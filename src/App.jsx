
import React, { useState } from "react";
import ProductList from "./components/ProductList";
import DarkModeToggle from "./components/DarkModeToggle";
import Cart from "./components/Cart";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [category, setCategory] = useState("All");

  const toggleDarkMode = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  const addToCart = (product) => {
    setCartItems((previousItems) => [...previousItems, product]);
  };

  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      <h1>Shopping App</h1>

      <DarkModeToggle
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <ProductList
        category={category}
        setCategory={setCategory}
        addToCart={addToCart}
      />

      <Cart cartItems={cartItems} />
    </div>
  );
}

export default App;
