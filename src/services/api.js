const API_KEY = '3f672d7322d2fa5c1ace306a507c134e'
const BASE_URL = 'https://api.themoviedb.org/3'

export const getPopularMovies = page =>
  fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  )

export const getTopRatedMovies = page =>
  fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
  )

export const getUpcomingMovies = page =>
  fetch(
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
  )

export const getMovieDetails = id =>
  fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`)

export const getMovieCast = id =>
  fetch(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`)

export const searchMovies = (query, page) =>
  fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`,
  )
