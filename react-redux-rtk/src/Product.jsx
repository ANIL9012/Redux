// Product.jsx - Updated version with better image handling
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./redux/productSlice";
import { addItem, removeItem } from "./redux/slice";

function Product() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const products = useSelector((state) => state.products.items);

  const handleAddToCart = (item) => {
    dispatch(addItem(item));
  };

  // Fallback image if original fails to load
  const handleImageError = (e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
  };

  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);

  return (
    <>
      <section className="product-section">
        <div className="grid">
          {products &&
            products.map((item) => {
              return (
                <div className="card" key={item.id}>
                  {/* IMAGE CONTAINER - Better structure */}
                  <div className="image-container">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      onError={handleImageError}
                      loading="lazy" // Lazy loading for better performance
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="content">
                    <h3 className="title">{item.title}</h3>
                    <span className="brand">{item.brand}</span>
                    <h2 className="price">${item.price}</h2>
                    <p className="rating">⭐ {item.rating}</p>

                    {cartSelector.find(
                      (cartItem) => cartItem.id === item.id,
                    ) ? (
                      <button
                        className="btn remove-btn"
                        onClick={() => dispatch(removeItem(item))}
                      >
                        Remove cart Item
                      </button>
                    ) : (
                      <button
                        className="btn"
                        onClick={() => dispatch(addItem(item))}
                      >
                        Add To Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </section>
    </>
  );
}

export default Product;
