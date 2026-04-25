import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home({ setShow }) {
  return (
    <div className="landing background-image">
      <h1>Welcome to Paradise Nursery</h1>
      <p>Bringing Nature to Your Home</p>
      <button onClick={() => setShow(true)}>Get Started</button>
    </div>
  );
}

function App() {
  const [show, setShow] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home setShow={setShow} />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/plants" element={<ProductList show={show} />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
