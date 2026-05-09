export default function RatingFilter({ setRatingFilter }) {
  return (
    <div className="rating-filter">
      <h3>Filter by Rating</h3>
      <select onChange={(e) => setRatingFilter(Number(e.target.value))}>
        <option value={0}>All ratings</option>
        <option value={4}>4 stars & up</option>
        <option value={3}>3 stars & up</option>
        <option value={2}>2 stars & up</option>
        <option value={1}>1 star & up</option>
      </select>
    </div>
  );
}
