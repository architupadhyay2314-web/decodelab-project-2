const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [];

// GET endpoint
app.get("/users", (req, res) => {
    res.json(users);
});

// POST endpoint
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and Email are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        message: "User added successfully",
        user: newUser
    });
});

// Home route
app.get("/", (req, res) => {
    res.send("Hello DecodeLabs Project 2");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});