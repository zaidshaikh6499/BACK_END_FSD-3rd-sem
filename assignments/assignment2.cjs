const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// 100 dummy products generate karne ke liye helper function
const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports'];
const products = Array.from({ length: 100 }, (_, i) => {
  const id = i + 1;
  return {
    id: id,
    name: `Product ${id}`,
    category: categories[id % categories.length],
    price: parseFloat((Math.random() * 900 + 100).toFixed(2)), // 100 se 1000 ke beech
    stock: Math.floor(Math.random() * 50) + 1
  };
});

// 1. GET: Saare 100 products fetch karein (with optional limit & category filter)
app.get('/api/products', (req, res) => {
  const { category, limit } = req.query;
  let results = products;

  if (category) {
    results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (limit) {
    results = results.slice(0, parseInt(limit));
  }

  res.json({
    total: results.length,
    data: results
  });
});

// 2. GET: ID ke basis par single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// 3. POST: Naya product add karein
app.post('/api/products', (req, res) => {
  const { name, category, price, stock } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const newProduct = {
    id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
    name,
    category: category || 'General',
    price: parseFloat(price),
    stock: stock ? parseInt(stock) : 0
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 4. PUT: Existing product update karein
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const { name, category, price, stock } = req.body;
  if (name) product.name = name;
  if (category) product.category = category;
  if (price) product.price = parseFloat(price);
  if (stock !== undefined) product.stock = parseInt(stock);

  res.json(product);
});

// 5. DELETE: Product delete karein
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const deletedProduct = products.splice(index, 1);
  res.json({ message: 'Product deleted successfully', product: deletedProduct[0] });
});

app.listen(PORT, () => {
  console.log(`Product API running at http://localhost:${PORT}/api/products`);
});