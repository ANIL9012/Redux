import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function AddToCart() {
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);
  return (
    <>
      <div className="header-right">
        {/* CART */}
        <Link to="/cart">
          <div className="cart">
            <span className="cartbucket">🛒</span>
            <div className="cart-count">
              {cartSelector.length ? cartSelector.length : 0}
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}

export default AddToCart;
