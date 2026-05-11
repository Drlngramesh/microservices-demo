const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "iPhone 16",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },

  {
    id: 2,
    name: "MacBook Pro",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  },

  {
    id: 3,
    name: "AirPods",
    price: 300,
    image:
      "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5"
  }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
