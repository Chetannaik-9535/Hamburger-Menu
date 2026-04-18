// Write your code here
import {GiHamburgerMenu} from 'react-icons/gi'
import {Link} from 'react-router-dom'
import Popup from 'reactjs-popup'
import {IoMdClose} from 'react-icons/io'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import './index.css'

const Header = () => (
  <nav className="Header-container">
    <Link to="/">
    <img
      src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
      className="image"
      alt="website logo"
    />
    </Link>
    <Popup
      modal
      trigger={
        <button className="button" data-testid="hamburgerIconButton">
          <GiHamburgerMenu className="FaBars" />
        </button>
      }
    >
      {close => (
        <>
          <button
            className="button"
            type="button"
            data-testid="closeButton"
            onClick={() => close()}
          >
            <IoMdClose />
          </button>

          <ul>
            <li className="heading">
              <Link to="/" onClick={() => close()}>
                <AiFillHome /> Home
              </Link>
            </li>
            <li className="heading">
              <Link to="/about" onClick={() => close()}>
                <BsInfoCircleFill /> About
              </Link>
            </li>
          </ul>
        </>
      )}
    </Popup>
  </nav>
)

export default Header
