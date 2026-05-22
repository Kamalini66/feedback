const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Store feedbacks
let feedbacks = [];

// POST Route
app.post("/feedback", (req, res) => {

    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
        return res.status(400).send("All fields are required");
    }

    // Store data
    feedbacks.push({
        name,
        email,
        message
    });

    console.log(feedbacks);

    res.status(201).send("Feedback Submitted Successfully");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});