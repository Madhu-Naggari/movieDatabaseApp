import {Link} from 'react-router-dom'
import './MovieCard.css'

const IMG_URL = 'https://image.tmdb.org/t/p/w500'

const MovieCard = ({movie}) => (
  <div className="movie-card">
    <img
      src={
        movie.poster_path
          ? `${IMG_URL}${movie.poster_path}`
          : 'https://via.placeholder.com/300'
      }
      alt={movie.title}
    />
    <h4>{movie.title}</h4>
    <p>⭐ {movie.vote_average}</p>
    <Link to={`/movie/${movie.id}`}>
      <button type="button">View Details</button>
    </Link>
  </div>
)

export default MovieCard
