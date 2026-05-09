import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductGrid from "../components/ProductGrid";

export default function CategoryPage({
  addToCart,
  addToWishlist,
}) {
  const { name } = useParams();
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === name.toLowerCase(),
  );

  return (
    <section className="category-page">
      <h1>{name.charAt(0).toUpperCase() + name.slice(1)} Products</h1>
      {filtered.length > 0 ? (
        <ProductGrid
          products={filtered}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
        />
      ) : (
        <p>No products found in this category.</p>
      )}
    </section>
  );
}
