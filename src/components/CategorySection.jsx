import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    name: "Electronics",
    img: "https://m.media-amazon.com/images/I/61n1Gu3-5pL._AC_UL320_.jpg",
  },
  {
    id: 2,
    name: "Fashion",
    img: "https://m.media-amazon.com/images/I/31tJpCEwN8L._AC_UL320_.jpg",
  },
  {
    id: 3,
    name: "Home",
    img: "https://m.media-amazon.com/images/G/53/Amazon.za/Events/2026/Mothers_day/Mothers_days_434x290_Hk._CB782057736_UC432,290_.jpg",
  },
  {
    id: 4,
    name: "Beauty",
    img: "https://m.media-amazon.com/images/I/51vvdh82TDL._AC_UL320_.jpg",
  },
];

export default function CategorySection({ onSelectCategory }) {
  return (
    <div className="categories">
      {categories.map((cat) => (
        <Link
          to={`/category/${cat.name.toLowerCase()}`}
          key={cat.id}
          className="category-card"
          onClick={() => onSelectCategory(cat.name.toLowerCase())}
        >
          <img src={cat.img} alt={cat.name} />
          <h3>{cat.name}</h3>
        </Link>
      ))}
    </div>
  );
}