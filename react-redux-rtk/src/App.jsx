import { use } from "react";
import "./App.css";
import Header from "./Header.jsx";
import Product from "./Product.jsx";
import { useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CartList from "./CartList.jsx";

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Product />}></Route>
          <Route path="/cart" element={<CartList />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
