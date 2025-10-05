import { useState } from "react";
import "./ProductCard.css"; // CSS dosyanı import et

function ProductCard({ product }) {
  const [color, setColor] = useState("yellow");
  // Rating'i 0.5 basamağına yuvarla
  const rating = Math.round(product.popularityScore * 5 * 2) / 2;

  // Yıldızları render et
  const renderStars = (rating) => {
    const stars = [];
    let fullStars = Math.floor(rating);
    let halfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={"full" + i} className="star full">★</span>
      );
    }

    if (halfStar) {
      stars.push(
        <span key="half" className="star half">
          <span className="star-left">★</span>
          <span className="star-right">★</span>
        </span>
      );
    }

    while (stars.length < 5) {
      stars.push(
        <span key={"empty" + stars.length} className="star empty">★</span>
      );
    }

    return stars;
  };

  const colorLabels = { yellow: "Yellow Gold", white: "White Gold", rose: "Rose Gold" };
  const price = (product.weight * 100).toFixed(2);

  return (
    <div className="product-container">
      <div className="product-image-container">
        <img src={product.images[color]} alt={product.name} className="product-image" />
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${price} USD</p>

        <div className="color-selector">
          <div className="color-options">
            <button
              onClick={() => setColor("yellow")}
              className={`color-btn ${color === "yellow" ? "selected" : ""}`}
              style={{ background: "#E6CA97" }}
            />
            <button
              onClick={() => setColor("white")}
              className={`color-btn ${color === "white" ? "selected" : ""}`}
              style={{ background: "#D9D9D9" }}
            />
            <button
              onClick={() => setColor("rose")}
              className={`color-btn ${color === "rose" ? "selected" : ""}`}
              style={{ background: "#E1A4A9" }}
            />
          </div>
          <p className="color-label">{colorLabels[color]}</p>
        </div>

        <div className="product-rating">
          <div className="stars">{renderStars(rating)}</div>
          <span className="rating-number">{rating.toFixed(1)}/5</span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
