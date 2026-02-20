import {Route, Switch} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import TopRated from './components/TopRated'
import Upcoming from './components/UpComing'
import MovieDetails from './components/MovieDetails'
import Search from './components/Search'

const App = () => (
  <div>
    <Navbar />
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/top-rated" component={TopRated} />
      <Route exact path="/upcoming" component={Upcoming} />
      <Route exact path="/movie/:id" component={MovieDetails} />
      <Route exact path="/search/:query" component={Search} />
    </Switch>
  </div>
)

export default App
