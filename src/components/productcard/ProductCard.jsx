import React from "react";
import useCart from "../../store/context/CartContext";
import "./productcard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="product-card h-100">

        {/* Image */}
        <div className="product-image-wrapper">
          <img
            src={product.image || "https://via.placeholder.com/300x200"}
            alt={product.name}
            className="product-image"
          />

          <span className="price-badge">₹{product.price}</span>
        </div>

        {/* Content */}
        <div className="product-body">
          <h5 className="product-title">{product.name}</h5>

          <p className="product-desc">
            {product.description ||
              "High-quality product designed for everyday use."}
          </p>

          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            🛒 Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;