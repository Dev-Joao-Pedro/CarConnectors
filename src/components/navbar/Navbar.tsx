import { NavLink, useNavigate } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHouse } from "@fortawesome/free-solid-svg-icons"
import { faCar } from "@fortawesome/free-solid-svg-icons"
import { faStar } from "@fortawesome/free-solid-svg-icons"
import { faAddressCard } from "@fortawesome/free-regular-svg-icons"
import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons"
import { Button } from "../button"
import useAuth from "../../hooks/useAuth"

const Navbar = () => {

  const { signout } = useAuth()
  const navigate = useNavigate()

  const user = localStorage.getItem('user_token')

  return (
    <nav className="d-flex align-items-center">
      <FontAwesomeIcon className="text-danger" icon={faHouse} />
      <NavLink to='/' className='me-3 ms-1 text-decoration-none text-danger active'>Home</NavLink>
      <FontAwesomeIcon className="text-danger" icon={faCar} />
      <NavLink to='/cars' className='me-3 ms-1 text-decoration-none text-danger'>Carros</NavLink>
      <FontAwesomeIcon className="text-danger" icon={faStar} />
      <NavLink to='/dashboard' className='me-3 ms-1 text-decoration-none text-danger'>Dashboard</NavLink>
      {
        user ? <Button Type="button" Text="Sair" onClick={() => [signout(), navigate('/login')]} /> : (
          <>
            <FontAwesomeIcon className="text-danger" icon={faAddressCard} />
            <NavLink to='/register' className='me-3 ms-1 text-decoration-none text-danger'>Cadastrar-se</NavLink>
            <FontAwesomeIcon className="text-danger" icon={faArrowRightToBracket} />
            <NavLink to='/login' className='me-3 ms-1 text-decoration-none text-danger'>Login</NavLink>
          </>
        )
      }

    </nav>
  )
}

export default Navbar