const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 5000;

// Fake database
let foods = [
    {
        id: 1,
        name: "Jollof Rice",
        price: 3500,
        image: "https://images.unsplash.com/photo-1604908176997-4314dcd3f6bb"
    },
    {
        id: 2,
        name: "Afang Soup",
        price: 4000,
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f"
    },
    {
        id: 3,
        name: "Pepper Soup",
        price: 3000,
        image: "https://images.unsplash.com/photo-1604909052743-94e838986d24"
    }
];

let orders = [];

// Get all foods
app.get("/foods", (req, res) => {
    res.json(foods);
});

// Book order
app.post("/order", (req, res) => {
    const order = {
        id: orders.length + 1,
        foodId: req.body.foodId,
        status: "BOOKED"
    };
    orders.push(order);
    res.json(order);
});

// Cancel order
app.delete("/order/:id", (req, res) => {
    orders = orders.filter(o => o.id != req.params.id);
    res.json({ message: "Order Cancelled" });
});

// Admin login
app.post("/admin-login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "admin123") {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// Customer login
app.post("/customer-login", (req, res) => {
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

