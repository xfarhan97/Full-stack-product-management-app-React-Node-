const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let products = [
  {
    id: 1,
    name: "Essence Mascara Lash Princess",
    price: 9.99,
    image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
  },
  {
    id: 2,
    name: "Eyeshadow Palette With Mirror",
    price: 19.99,
    image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
  },
  {
    id: 3,
    name: "Powder Canister",
    price: 14.99,
    image: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
  },
  {
    id: 4,
    name: "Red Lipstick",
    price: 12.99,
    image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
  },
  {
    id: 5,
    name: "Calvin Klein CK One",
    price: 49.99,
    image: "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
  },
  {
    id: 6,
    name: "Chanel Coco Noir Eau De",
    price: 129.99,
    image: "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
  },
  {
    id: 7,
    name: "Dior J'adore",
    price: 89.99,
    image: "https://cdn.dummyjson.com/product-images/fragrances/dior-jadore/1.webp",
  },
  {
    id: 8,
    name: "Dolce Shine Eau de",
    price: 69.99,
    image: "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp",
  },
  {
    id: 9,
    name: "Gucci Bloom Eau de",
    price: 79.99,
    image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
  },
  {
    id: 10,
    name: "Annibale Colombo Bed",
    price: 1899.99,
    image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
  },
  {
    id: 11,
    name: "Annibale Colombo Sofa",
    price: 2499.99,
    image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
  },
  {
    id: 12,
    name: "Bedside Table",
    price: 299.99,
    image: "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
  },
  {
    id: 13,
    name: "Office Chair",
    price: 499.99,
    image: "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
  },
  {
    id: 14,
    name: "Bathroom Sink",
    price: 799.99,
    image: "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp",
  },
  {
    id: 15,
    name: "Apple",
    price: 1.99,
    image: "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp",
  },
  {
    id: 16,
    name: "Eggs",
    price: 2.99,
    image: "https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp",
  },
  {
    id: 17,
    name: "Chicken Meat",
    price: 9.99,
    image: "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp",
  },
  {
    id: 18,
    name: "Cooking Oil",
    price: 4.99,
    image: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp",
  },
  {
    id: 19,
    name: "Cucumber",
    price: 1.49,
    image: "https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp",
  },
  {
    id: 20,
    name: "Ice Cream",
    price: 5.49,
    image: "https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp",
  }
];


// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET single product
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
});

// CREATE product
app.post("/products", (req, res) => {
  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    price: req.body.price,
    image: req.body.image,
    description: req.body.description,
  };

  products.push(newProduct);
  res.json(newProduct);
});
// UPDATE product
app.put("/products/:id", (req, res) => {
  let updatedProduct;

  products = products.map((p) => {
    if (p.id == req.params.id) {
      updatedProduct = { ...p, ...req.body };
      return updatedProduct;
    }
    return p;
  });

  res.json(updatedProduct);
});

// DELETE product
app.delete("/products/:id", (req, res) => {
  products = products.filter((p) => p.id != req.params.id);
  res.json({ message: "Deleted successfully" });
});

app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});