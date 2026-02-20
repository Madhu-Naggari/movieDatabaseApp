import {Component} from 'react'
import {getMovieDetails, getMovieCast} from '../../services/api'
import './movieDetails.css'

const IMG_URL = 'https://image.tmdb.org/t/p/w500'

class MovieDetails extends Component {
  state = {
    movie: {},
    cast: [],
    isLoading: false,
    isError: false,
  }

  componentDidMount() {
    const {match} = this.props
    const {params} = match
    const {id} = params
    this.fetchData(id)
  }

  fetchData = async id => {
    this.setState({isLoading: true})

    try {
      const movieRes = await getMovieDetails(id)
      const castRes = await getMovieCast(id)

      if (!movieRes.ok || !castRes.ok) throw new Error()

      const movieData = await movieRes.json()
      const castData = await castRes.json()

      this.setState({
        movie: movieData,
        cast: castData.cast,
        isLoading: false,
      })
    } catch {
      this.setState({isLoading: false, isError: true})
    }
  }

  render() {
    const {movie, cast, isLoading, isError} = this.state

    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>Error loading movie</p>

    return (
      <div className="details-page">
        <div className="movie-section">
          <img src={`${IMG_URL}${movie.poster_path}`} alt={movie.title} />
          <div>
            <h2>{movie.title}</h2>
            <p>⭐ {movie.vote_average}</p>
            <p>Runtime: {movie.runtime} mins</p>
            <p>Release: {movie.release_date}</p>
            <p>{movie.overview}</p>
          </div>
        </div>

        <h3 className="cast-title">Cast</h3>

        <div className="cast-grid">
          {cast.slice(0, 12).map(actor => (
            <div key={actor.id} className="cast-card">
              <img
                src={
                  actor.profile_path
                    ? `${IMG_URL}${actor.profile_path}`
                    : 'https://via.placeholder.com/300x450?text=No+Image'
                }
                alt={actor.original_name}
              />
              <p className="cast-name">{actor.original_name}</p>
              <p className="cast-character">{actor.character}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export default MovieDetails
