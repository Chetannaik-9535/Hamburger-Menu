// Write your code here
import './index.css'
import Header from '../Header'

const NotFound = () => (
  <div className="NotFound-container">
    <Header />
    <img
      src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
      className="card-img"
      alt="not found"
    />
    <h1 className="message">Lost Your Way?</h1>
    <p className="description">
      Sorry, we cannot find that page. You will find lots to explore on the home
      page
    </p>
  </div>
)

export default NotFound
