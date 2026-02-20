import {Component} from 'react'
import {searchMovies} from '../../services/api'
import MovieGrid from '../MovieGrid'
import Pagination from '../Pagination'

class Search extends Component {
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

  componentDidUpdate(prevProps, prevState) {
    const {
      match: {
        params: {query},
      },
    } = this.props

    const {
      match: {
        params: {query: prevQuery},
      },
    } = prevProps

    const {page} = this.state
    const {page: prevPage} = prevState

    if (prevQuery !== query || prevPage !== page) {
      this.fetchData()
    }
  }

  fetchData = async () => {
    const {
      match: {
        params: {query},
      },
    } = this.props

    const {page} = this.state

    this.setState({isLoading: true, isError: false})

    try {
      const res = await searchMovies(query, page)
      if (!res.ok) throw new Error()

      const data = await res.json()

      this.setState({
        movies: data.results,
        totalPages: data.total_pages,
        isLoading: false,
      })
    } catch (error) {
      this.setState({isLoading: false, isError: true})
    }
  }

  render() {
    const {movies, page, totalPages, isLoading, isError} = this.state

    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>Error loading search</p>

    return (
      <>
        <MovieGrid movies={movies} />
        <Pagination
          page={page}
          totalPages={totalPages}
          onNext={() =>
            this.setState(prevState => ({
              page: prevState.page + 1,
            }))
          }
          onPrev={() =>
            this.setState(prevState => ({
              page: prevState.page - 1,
            }))
          }
        />
      </>
    )
  }
}

export default Search
