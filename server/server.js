const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();

connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to ShopEZ Backend");
});

app.listen(5000, () => {
    console.log("Server is running on Port 5000");
});