import React from "react";
import Counter from "./components/Counter";
import ProductLike from "./components/ProductLike";
import "./index.css";

function App() {
  return (
    <div className="app">
      <h1>React Assignment #5</h1>

      <Counter />

      <div className="products">
        <ProductLike name="Laptop" />
        <ProductLike name="Phone" />
        <ProductLike name="Headphones" />
      </div>
    </div>
  );
}

export default App;