import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import './navbar.css'

class Navbar extends Component {
  state = {query: ''}

  handleChange = e => this.setState({query: e.target.value})

  handleSearch = () => {
    const {history} = this.props
    const {query} = this.state

    if (query.trim()) {
      history.push(`/search/${query}`)
      this.setState({query: ''})
    }
  }

  render() {
    const {query} = this.state

    return (
      <nav className="navbar">
        <Link to="/">
          <h2>movieDB</h2>
        </Link>

        <div className="nav-links">
          <Link to="/">Popular</Link>
          <Link to="/top-rated">Top Rated</Link>
          <Link to="/upcoming">Upcoming</Link>
        </div>

        <div>
          <input value={query} onChange={this.handleChange} />
          <button onClick={this.handleSearch} type="button">
            Search
          </button>
        </div>
      </nav>
    )
  }
}

export default withRouter(Navbar)
