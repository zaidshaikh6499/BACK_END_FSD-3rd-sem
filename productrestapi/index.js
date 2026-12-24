import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 8000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const productsFile = path.join(__dirname, "product.json");

app.use(express.json());

function readProducts() {
    return JSON.parse(fs.readFileSync(productsFile, "utf8"));
}

function writeProducts(products) {
    fs.writeFileSync(productsFile, `${JSON.stringify(products, null, 2)}\n`);
}

function validateProduct(body) {
    if (!body.name || !body.category || body.price === undefined || body.stock === undefined) {
        return "name, category, price, and stock are required";
    }

    if (typeof body.name !== "string" || typeof body.category !== "string") {
        return "name and category must be strings";
    }

    if (typeof body.price !== "number" || body.price < 0 || !Number.isFinite(body.price)) {
        return "price must be a non-negative number";
    }

    if (!Number.isInteger(body.stock) || body.stock < 0) {
        return "stock must be a non-negative integer";
    }

    return null;
}

app.get("/products", (req, res) => {
    const products = readProducts();
    const { category, minPrice, maxPrice } = req.query;
    const filteredProducts = products.filter((product) => {
        const matchesCategory = !category || product.category.toLowerCase() === category.toLowerCase();
        const matchesMinPrice = minPrice === undefined || product.price >= Number(minPrice);
        const matchesMaxPrice = maxPrice === undefined || product.price <= Number(maxPrice);
        return matchesCategory && matchesMinPrice && matchesMaxPrice;
    });

    res.json(filteredProducts);
});

app.get("/products/:id", (req, res) => {
    const product = readProducts().find((item) => item.id === Number(req.params.id));
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
});

app.post("/products", (req, res) => {
    const error = validateProduct(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const products = readProducts();
    const product = {
        id: products.length ? Math.max(...products.map((item) => item.id)) + 1 : 1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock
    };

    products.push(product);
    writeProducts(products);
    res.status(201).json(product);
});

function updateProduct(req, res) {
    const products = readProducts();
    const productIndex = products.findIndex((item) => item.id === Number(req.params.id));
    if (productIndex === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

    const updatedProduct = { ...products[productIndex], ...req.body };
    const error = validateProduct(updatedProduct);
    if (error) {
        return res.status(400).json({ error });
    }

    updatedProduct.id = products[productIndex].id;
    products[productIndex] = updatedProduct;
    writeProducts(products);
    res.json(updatedProduct);
}

app.put("/products/:id", updateProduct);
app.patch("/products/:id", updateProduct);

app.delete("/products/:id", (req, res) => {
    const products = readProducts();
    const productIndex = products.findIndex((item) => item.id === Number(req.params.id));
    if (productIndex === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

    const [deletedProduct] = products.splice(productIndex, 1);
    writeProducts(products);
    res.json({ message: "Product deleted successfully", product: deletedProduct });
});

app.listen(port, () => {
    console.log(`Product API is running at http://localhost:${port}`);
});
