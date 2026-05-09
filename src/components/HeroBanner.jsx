import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const banners = [
  { 
    img: "https://m.media-amazon.com/images/I/71hrRtYZWIL._SX3000_.jpg", 
    link: "/category/electronics" 
  },
  { 
    img: "https://m.media-amazon.com/images/I/71qinZyR2oL._SX3000_.jpg", 
    link: "/category/fashion" 
  },
  { 
    img: "https://m.media-amazon.com/images/I/71zaz5lwxhL._SX3000_.jpg", 
    link: "/category/home" 
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <Link to={banners[current].link}>
        <img 
          src={banners[current].img} 
          alt={`Banner ${current + 1}`} 
          className="hero-img" 
        />
      </Link>

      <div className="hero-controls">
        {banners.map((_, index) => (
          <button
            key={index}
            className={index === current ? "active" : ""}
            onClick={() => setCurrent(index)}
          >
            ●
          </button>
        ))}
      </div>
    </section>
  );
}
