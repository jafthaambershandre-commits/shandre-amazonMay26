export default function SortDropdown({ setSortOption }) {
  return (
    <div className="sort-dropdown">
      <h3>Sort By</h3>
      <select onChange={(e) => setSortOption(e.target.value)}>
        <option value="default">Default</option>
        <option value="priceLowHigh">Price: Low to High</option>
        <option value="priceHighLow">Price: High to Low</option>
        <option value="ratingHighLow">Rating: High to Low</option>
      </select>
    </div>
  );
}
