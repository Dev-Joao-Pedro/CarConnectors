import { NavLink } from "react-router-dom"
import './Footer.css'
import Logo from '../../assets/images/Logo.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faTwitter } from "@fortawesome/free-brands-svg-icons"
import { faFacebook } from "@fortawesome/free-brands-svg-icons"

const Footer = () => {
  return (
    <>
    
    <footer className="p-4 footer">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-6 col-lg-6">
              <img className="w-50 logo-footer me-3" src={Logo} alt="Logo" />
              <p className="fw-bold text-light">Conecte-se Conosco</p>
              <div className="d-flex align-items-center">
                  <div className="border border-2 p-2 ms-2 icons-border">
                    <FontAwesomeIcon className="icons-footer" icon={faInstagram} color="#ffffff" />
                  </div>
                  <div className="border border-2 p-2 ms-2 icons-border">
                    <FontAwesomeIcon className="icons-footer" icon={faTwitter} color="#ffffff" />
                  </div>
                  <div className="border border-2 p-2 ms-2 icons-border">
                    <FontAwesomeIcon className="icons-footer" icon={faFacebook} color="#ffffff" />
                  </div>
              </div>
          </div>
          <div className="col-12 col-md-6 col-lg-6 mt-4">
              <p className="fw-bold text-light">Páginas</p>
              <div className="d-flex flex-column">
                <NavLink to='/' className='text-decoration-none text-danger active'>Home</NavLink>
                <NavLink to='/cars' className='text-decoration-none text-danger'>Carros</NavLink>
                <NavLink to='/dashboard' className='text-decoration-none text-danger'>Dashboard</NavLink>
                <NavLink to='/registerCars' className='text-decoration-none text-danger'>Adicione o seu carro</NavLink>
              </div>
          </div>
        </div>
      </div>
    </footer>
    <div className="bg-danger p-4 text-center">
        <p className="text-light">© 2024 Car Connectors. Todos os direitos reservados.</p>
    </div>
    </>
  )
}

export default Footer
