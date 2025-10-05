import { useEffect, useState, useRef } from "react";
import { useSwipeable } from "react-swipeable";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [itemWidth, setItemWidth] = useState(0);
  const trackRef = useRef(null);

  // Ürünleri yükle
  useEffect(() => {
    fetch('http://localhost:5001/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, []);

  // Responsive itemsPerPage
  useEffect(() => {
    const updateItems = () => {
      const width = window.innerWidth;
      if (width <= 480) setItemsPerPage(1);
      else if (width <= 768) setItemsPerPage(2);
      else if (width <= 1024) setItemsPerPage(3);
      else setItemsPerPage(4);
    };
    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  // Item width ölç
  useEffect(() => {
    if (trackRef.current) {
      const firstItem = trackRef.current.querySelector(".carousel-item");
      if (firstItem) setItemWidth(firstItem.offsetWidth + 20); // gap 20px
    }
  }, [products, itemsPerPage]);

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, products.length - itemsPerPage));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  // Swipe eventleri
  const handlers = useSwipeable({
    onSwipedLeft: () => nextSlide(),
    onSwipedRight: () => prevSlide(),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true
  });

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  const maxSlides = Math.max(0, products.length - itemsPerPage);
  const thumbWidth = maxSlides > 0 ? (itemsPerPage / products.length) * 100 : 100;
  const thumbPosition = maxSlides > 0 ? (currentIndex / maxSlides) * (100 - thumbWidth) : 0;

  return (
    <div className="app-container">
      <h1 className="page-title">Product List</h1>

      <div className="carousel-wrapper">
        {/* Swipeable container */}
        <div className="carousel-overflow" {...handlers}>
          <div
            className="carousel-track"
            ref={trackRef}
            style={{
              transform: `translateX(-${currentIndex * itemWidth}px)`,
              transition: 'transform 0.4s ease'
            }}
          >
            {products.map((product, idx) => (
              <div key={idx} className="carousel-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Oklar */}
        {currentIndex > 0 && (
          <button className="carousel-arrow left" onClick={prevSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        {currentIndex < products.length - itemsPerPage && (
          <button className="carousel-arrow right" onClick={nextSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}

        {/* Scrollbar */}
        {maxSlides > 0 && (
          <div className="scrollbar-container">
            <div className="scrollbar-track">
              <div
                className="scrollbar-thumb"
                style={{
                  width: `${thumbWidth}%`,
                  left: `${thumbPosition}%`
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
