const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());

// JSON dosyasını oku
const rawData = fs.readFileSync("./products.json");
const products = JSON.parse(rawData);

// Root endpoint (test için)
app.get("/", (req, res) => {
  res.send("API çalışıyor! Ürünler için /products endpointini kullanın.");
});

// Products endpoint
app.get("/products", (req, res) => {
  const goldPrice = 60; // Şimdilik sabit (USD/gram), sonra gerçek API'den alınacak

  const mapped = products.map((p) => {
    // Fiyat hesaplama
    const price = (p.popularityScore + 1) * p.weight * goldPrice;

    // Popülerliği 0–5 arası skala ile dönüştür
    const popularity = +(p.popularityScore * 5).toFixed(1);

    return {
      ...p,
      price: price.toFixed(2),
      displayPopularity: popularity,
    };
  });

  res.json(mapped);
});

// Sunucuyu başlat
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Backend API çalışıyor: http://localhost:${PORT}`);
});
