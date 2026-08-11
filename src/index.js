const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/xz", (req, res) => {
    res.json({
        message: "Welcome to the Node.js CI/CD demo!",
        time: new Date()
    });
});

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Node.js CI/CD demo!",
        time: new Date()
    });
});

app.get("/hi", (req, res) => {
    res.json({
        message: "Hi from Node.js!",
        time: new Date()
    });
});

app.get("/health-ab", (req, res) => {
    res.json({
        status: "OK",
        time: new Date()
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});