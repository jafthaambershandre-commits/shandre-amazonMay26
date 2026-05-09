import { useNavigate } from "react-router-dom";

export default function WishlistPage({
  wishlist,
  removeFromWishlist,
  addToCart,
}) {
  const navigate = useNavigate();

  return (
    <section className="wishlist-container">
      <h1>My Wishlist</h1>

      {wishlist.length > 0 ? (
        wishlist.map((item) => (
          <div key={item.id} className="wishlist-item">
            <img src={item.image} alt={item.name} />

            <div>
              <h3>{item.name}</h3>
              <p>R{item.price.toFixed(2)}</p>

              {/* Move to cart + remove from wishlist */}
              <button
                onClick={() => {
                  addToCart(item);
                  removeFromWishlist(item.id);
                }}
              >
                Move to Cart 🛒
              </button>

              <button onClick={() => removeFromWishlist(item.id)}>
                Remove ❌
              </button>

              <button onClick={() => navigate("/")}>
                Continue Shopping
              </button>
            </div>
          </div>
        ))
      ) : (
        <>
          <p>Your wishlist is empty ❤️</p>
          <p>Save items you like to view them later.</p>

          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </>
      )}
    </section>
  );
}