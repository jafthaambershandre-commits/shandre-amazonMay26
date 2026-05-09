import { Link } from "react-router-dom";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

function renderStars(rating) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} color="#f0c14b" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} color="#f0c14b" />);
    } else {
      stars.push(<FaRegStar key={i} color="#f0c14b" />);
    }
  }

  return <div className="stars">{stars}</div>;
}

export default function ProductCard({
  product,
  addToCart,
  addToWishlist,
}) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
      </Link>

      <p>
        {renderStars(product.rating)} ({product.rating})
      </p>

      <p>R{product.price.toFixed(2)}</p>

      <div className="product-actions">
        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <button onClick={() => addToWishlist(product)}>
          Save for Later ❤️
        </button>
      </div>
    </div>
  );
}