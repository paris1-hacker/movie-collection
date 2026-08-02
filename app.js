const express = require("express");
const movieRoutes = require("./routes/movieRoutes");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use("/movies", movieRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to the Movie Collection API");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});


