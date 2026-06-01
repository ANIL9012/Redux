import React, { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearItem, removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";

function CartList() {
  const cartSelecter = useSelector((state) => state.cart.items);
  const [cartItems, setCartItems] = useState(cartSelecter);

  useEffect(() => {
    setCartItems(cartSelecter);
  }, [cartSelecter]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  console.log(cartSelecter);

  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) ? parseInt(q) : 1;
    const cartTempItems = cartSelecter.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });
    setCartItems(cartTempItems);
  };

  const handlePlaceOrder = () => {
    localStorage.clear();
    dispatch(clearItem());
    alert("Order Placed Successfully");
    navigate("/");
  };

  return (
    <div className="cart-container">
      {/* HEADER */}
      <div className="card-header">
        <h2>Your Cart Items</h2>
        <span>{cartItems.length} Items</span>
      </div>

      {/* CART ITEMS */}
      {cartItems.length > 0 ? (
        cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-info">
              {/* IMAGE */}
              <img src={item.thumbnail} alt={item.title} />

              {/* DETAILS */}
              <div className="item-details">
                <h4>{item.title}</h4>
                <p>{item.brand}</p>
              </div>
            </div>

            {/* ACTION */}
            <div className="item-action">
              <div style={{ display: "flex" }}>
                <input
                  onChange={(e) => manageQuantity(item.id, e.target.value)}
                  type="number"
                  placeholder="Enter Quantity"
                  value={item.quantity ? item.quantity : 1}
                />
                <div>
                  <span className="price">
                    $
                    {(item.quantity
                      ? item.price * item.quantity
                      : item.price
                    ).toFixed(2)}
                  </span>
                  <button
                    onClick={() => dispatch(removeItem(item))}
                    className="btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h3>No Cart Items</h3>
      )}

      {/* FOOTER */}
      <div className="cart-footer">
        Total: $
        {cartItems
          .reduce(
            (sum, item) =>
              item.quantity
                ? sum + item.price * item.quantity
                : sum + item.price,
            0,
          )
          .toFixed(2)}
      </div>
      <button onClick={handlePlaceOrder} className="btn">
        Please Order
      </button>
    </div>
  );
}

export default CartList;
