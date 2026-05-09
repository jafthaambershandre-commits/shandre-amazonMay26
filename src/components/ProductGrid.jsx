import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  addToCart,
  addToWishlist,
}) {
  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
        />
      ))}
    </section>
  );
}