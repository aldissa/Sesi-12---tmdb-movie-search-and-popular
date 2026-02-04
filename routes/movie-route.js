const express = require('express')
const movieController = require('../controllers/movie-controller')
const router = express.Router()

router.get('/movie', movieController.searchMovie)
router.get('/popular', movieController.getPopulerMovies)

module.exports = router