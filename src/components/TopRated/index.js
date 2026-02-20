import {Component} from 'react'
import {getTopRatedMovies} from '../../services/api'
import MovieGrid from '../MovieGrid'
import Pagination from '../Pagination'

class Home extends Component {
  state = {
    movies: [],
    page: 1,
    totalPages: 1,
    isLoading: false,
    isError: false,
  }

  componentDidMount() {
    this.fetchData()
  }

  fetchData = async () => {
    const {page} = this.state
    this.setState({isLoading: true})

    try {
      const res = await getTopRatedMovies(page)
      if (!res.ok) throw new Error()
      const data = await res.json()

      this.setState({
        movies: data.results,
        totalPages: data.total_pages,
        isLoading: false,
      })
    } catch {
      this.setState({isLoading: false, isError: true})
    }
  }

  handleNext = () => {
    this.setState(prev => ({page: prev.page + 1}), this.fetchData)
  }

  handlePrev = () => {
    this.setState(prev => ({page: prev.page - 1}), this.fetchData)
  }

  render() {
    const {movies, page, totalPages, isLoading, isError} = this.state

    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>Something went wrong</p>

    return (
      <>
        <MovieGrid movies={movies} />
        <Pagination
          page={page}
          totalPages={totalPages}
          onNext={this.handleNext}
          onPrev={this.handlePrev}
        />
      </>
    )
  }
}

export default Home
