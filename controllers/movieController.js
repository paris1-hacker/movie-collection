const movies = require("../data/movies");

// GET /movies
const getMovies = (req, res) => {
    res.status(200).json(movies);
};

// POST /movies
const addMovie = (req, res) => {
    const { title, genre, year } = req.body;

    // Validate input
    if (!title || !genre || !year) {
        return res.status(400).json({
            message: "Title, genre and year are required."
        });
    }

    const movie = {
        title,
        genre,
        year
    };

    movies.push(movie);

    res.status(201).json({
        message: "Movie added successfully",
        movie
    });
};

module.exports = {
    getMovies,
    addMovie
};