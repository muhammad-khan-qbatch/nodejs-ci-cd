const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/xz", (req, res) => {
    res.json({
        message: "Welcome to the Node.js CI/CD demo!",
        time: new Date()
    });
});

app.get("/", async (req, res) => {
    try {
        const query = req.query.q || "Node.js";

        const response = await fetch(
            `https://www.google.com/search?q=${encodeURIComponent(query)}`,
            {
                headers: {
                    "User-Agent":
                        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
                },
            }
        );

        const data = await response.text();

        res.status(200).send(data);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Google request failed",
            message: error.message,
        });
    }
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