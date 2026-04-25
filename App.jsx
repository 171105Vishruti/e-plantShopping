import { useState } from "react";
import ProductList from "./components/ProductList";
import AboutUs from "./components/AboutUs";
import CartItem from "./components/CartItem";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <nav className="navbar">
        <h2>e-plantShopping</h2>
        <div>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("products")}>Plants</button>
          <button onClick={() => setPage("cart")}>Cart</button>
        </div>
      </nav>

      {page === "home" && (
        <div className="landing">
          <h1>Welcome to Paradise Nursery</h1>
          <button onClick={() => setPage("products")}>
            Get Started
          </button>
        </div>
      )}

      {page === "products" && <ProductList />}
      {page === "cart" && <CartItem />}
      {page === "about" && <AboutUs />}
    </div>
  );
}

export default App;
