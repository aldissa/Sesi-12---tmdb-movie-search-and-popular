const cache = require('../config/node-cache')
const tmdb = require('../config/tmdb')
const createMovie = require('../models/movie-model')

const searchMovie = async(req, res) => {
    const query = req.query.query
    if (!query) {
        res.status(500).json({
            msg : 'Query is required!!'
        })
    }

    if (cache.has(query)) {
        console.log(`Data fetch from cache`);
        return res.status(200).json(cache.get(query))
    } 

    try {
        const response = await tmdb.get('/search/movie', {
            params : {query}
        })

        const movieResult = response.data.results.map(createMovie)
        console.log(`Data fetch from tmdb server`);
        cache.set(query, movieResult)
        return res.status(200).json(movieResult)

    } catch (error) {
        console.log(error);
        
    }
}

const getPopulerMovies = async(req, res) => {
    try {
        if (cache.has('popular_movies')) {
            console.log(`Data popular fetch from cache`);
            return res.status(200).json(cache.get('popular_movies'));
        }

        const response = await tmdb.get('/movie/popular');
        const movieResult = response.data.results.map(createMovie);
        
        console.log(`Data popular fetch from tmdb server`);
        
        cache.set('popular_movies', movieResult);
        return res.status(200).json(movieResult);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Error fetching popular data" });
    }
}

module.exports = { searchMovie, getPopulerMovies }