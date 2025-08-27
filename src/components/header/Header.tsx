import Navbar from "../navbar/Navbar"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAddressCard, faArrowRightToBracket, faCar, faHouse, faStar } from "@fortawesome/free-solid-svg-icons"
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { NavLink, useNavigate } from "react-router-dom"
import { faX } from "@fortawesome/free-solid-svg-icons"
import './Header.css'
import Logo from '../../assets/images/Logo.png'
import { useState } from "react"
import { Button } from "../button"
import useAuth from "../../hooks/useAuth"

const Header = () => {

  const { signout } = useAuth()
  const navigate = useNavigate()

  const user = localStorage.getItem('user_token')

  const [isButtonPressed, setIsButtonPressed] = useState(false);

  const handleButtonClick = () => {
    setIsButtonPressed(!isButtonPressed);
  };

  return (
    <header className="header">
      <div className="d-flex justify-content-between align-items-center">
        <button onClick={handleButtonClick} className="d-lg-none ms-2 btn btn-outline-danger"><FontAwesomeIcon icon={faBars} /></button>
        <NavLink className='w-25 logo-header' to='/'><img className="img-fluid" src={Logo} alt="Logo" /></NavLink>
        <div className="d-none d-lg-block">
          <Navbar />
        </div>
        <div className={isButtonPressed ? 'modal d-flex justify-content-between p-2' : 'd-none'}>
          <div> 
            <button className="btn" onClick={handleButtonClick}><FontAwesomeIcon className="text-light" icon={faX} /></button>
            <div className="side p-2 w-100 rounded my-2">
              <FontAwesomeIcon className="text-danger" icon={faHouse} />
              <NavLink to='/' className='me-3 ms-1 text-decoration-none text-danger active'>Home</NavLink>
            </div>
            <div className="side p-2 w-100 rounded my-2">
              <FontAwesomeIcon className="text-danger" icon={faCar} />
              <NavLink to='/cars' className='me-3 ms-1 text-decoration-none text-danger'>Carros</NavLink>
            </div>
            <div className="side p-2 w-100 rounded my-2">
              <FontAwesomeIcon className="text-danger" icon={faStar} />
              <NavLink to='/dashboard' className='me-3 ms-1 text-decoration-none text-danger'>Dashboard</NavLink>
            </div>
          </div>
          <div>
            {
              user ? <Button Type="button" Text="Sair" onClick={() => [signout(), navigate('/login')]} /> : (
                <>
                  <div className="side p-2 w-100 rounded my-2">
                    <FontAwesomeIcon className="text-danger" icon={faAddressCard} />
                    <NavLink to='/register' className='me-3 ms-1 text-decoration-none text-danger'>Cadastrar-se</NavLink>
                  </div>
                  <div className="side p-2 w-100 rounded my-2">
                    <FontAwesomeIcon className="text-danger" icon={faArrowRightToBracket} />
                    <NavLink to='/login' className='me-3 ms-1 text-decoration-none text-danger'>Login</NavLink>
                  </div>
                </>
              )
            }
          </div>
        </div>
      </div>
    </header >
  )
}

export default Header
