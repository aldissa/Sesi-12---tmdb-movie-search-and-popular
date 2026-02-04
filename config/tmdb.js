require('dotenv').config()

const axios = require('axios')
const tmdb = axios.create({
    baseURL : 'https://api.themoviedb.org/3',
    headers : {
        Authorization : `Bearer ${process.env.TMDB_BEARER_TOKEN}`,
        Accept : 'application/json'
    }
})

module.exports = tmdb