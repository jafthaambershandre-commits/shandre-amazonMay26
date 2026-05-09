export default function PriceFilter({ onSelectPrice }) {
  return (
    <section className="price-filter">
      <h3>Filter by Price</h3>

      <div className="price-inputs">
        <select
          onChange={(e) => {
            const value = e.target.value;

            if (value === "all") {
              onSelectPrice({ min: 0, max: Infinity });
            } else if (value === "0-500") {
              onSelectPrice({ min: 0, max: 500 });
            } else if (value === "500-1000") {
              onSelectPrice({ min: 500, max: 1000 });
            } else if (value === "1000-5000") {
              onSelectPrice({ min: 1000, max: 5000 });
            } else if (value === "5000+") {
              onSelectPrice({ min: 5000, max: Infinity });
            }
          }}
        >
          <option value="all">All prices</option>
          <option value="0-500">R0 – R500</option>
          <option value="500-1000">R500 – R1000</option>
          <option value="1000-5000">R1000 – R5000</option>
          <option value="5000+">R5000 & above</option>
        </select>
      </div>
    </section>
  );
}