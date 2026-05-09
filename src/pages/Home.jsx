import { useState, useMemo } from "react";
import HeroBanner from "../components/HeroBanner";
import CategorySection from "../components/CategorySection";
import RatingFilter from "../components/RatingFilter";
import PriceFilter from "../components/PriceFilter";
import SortDropdown from "../components/SortDropdown";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Home({ addToCart, addToWishlist, searchTerm }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRating, setSelectedRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, Infinity]);
  const [sortOption, setSortOption] = useState("default");

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedRating(0);
    setPriceRange([0, Infinity]);
    setSortOption("default");
  };

  // FILTER PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;

      const matchesSearch = p.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesRating = selectedRating === 0 || p.rating >= selectedRating;

      const matchesPrice =
        p.price >= priceRange[0] && p.price <= priceRange[1];

      return matchesCategory && matchesSearch && matchesRating && matchesPrice;
    });
  }, [selectedCategory, selectedRating, priceRange, searchTerm]);

  // SORT PRODUCTS
  const sortedProducts = useMemo(() => {
    const arr = [...filteredProducts];

    if (sortOption === "priceLowHigh") {
      arr.sort((a, b) => a.price - b.price);
    } else if (sortOption === "priceHighLow") {
      arr.sort((a, b) => b.price - a.price);
    } else if (sortOption === "ratingHighLow") {
      arr.sort((a, b) => b.rating - a.rating);
    }

    return arr;
  }, [filteredProducts, sortOption]);

  return (
    <>
      <HeroBanner />

      <CategorySection onSelectCategory={setSelectedCategory} />

      <div className="filters-section">
        <div className="filter-card">
          <RatingFilter setRatingFilter={setSelectedRating} />
        </div>

        <div className="filter-card">
          <PriceFilter onSelectPrice={setPriceRange} />
        </div>

        <div className="filter-card">
          <SortDropdown setSortOption={setSortOption} />
        </div>

        <button className="clear-filters-btn" onClick={clearFilters}>
          Clear Filters
        </button>
      </div>

      {sortedProducts.length > 0 ? (
        <ProductGrid
          products={sortedProducts}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
        />
      ) : (
        <p className="no-results">
          No products found with current filters.
        </p>
      )}
    </>
  );
}