import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useState } from "react";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [qty, setQty] = useState(1);
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <section className="product-details">
        <h2>Product not found</h2>
        <p>The product you’re looking for doesn’t exist or was removed.</p>
      </section>
    );
  }

  return (
    <section className="product-details">
      <img src={product.image} alt={product.name} className="details-img" />
      <div className="details-info">
        <h1>{product.name}</h1>
        <p className="price">R{product.price.toFixed(2)}</p>
        <p className="rating">
          {"⭐".repeat(Math.floor(product.rating))}{" "}
          <span>({product.rating.toFixed(1)})</span>
        </p>
        <p>
          Lorem ipsum description for {product.name}. This is where you’d add
          product details, features, and specifications.
        </p>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => {
            const value = Number(e.target.value);
            if (value >= 1) setQty(value);
          }}
        />

        <button
          onClick={() => addToCart({ ...product, qty })}
          disabled={qty < 1}
        >
          Add to Cart
        </button>
      </div>
    </section>
  );
}
