import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAnglesRight, faSearch } from "@fortawesome/free-solid-svg-icons"
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons"
import { NavLink } from "react-router-dom"

export default function Home() {
  return (
    <main className="bg-black p-3">
      <div className="container">
        <div className="row mt-5">
          <div className="col-12 col-md-7 d-flex justify-content-center align-items-center align-items-md-start flex-column">
            <h2 className="text-light py-0 text-center text-md-start">Bem-vindo ao Car Connectors</h2>
            <p className="text-light py-0 text-center text-md-start">O lugar para encontrar os carros dos seus sonhos!</p>
          </div>
          <div className="col-12 col-md-5 d-flex align-items-center justify-content-center mt-5 mt-lg-0">
            <img className="img-fluid" src="https://www.pngmart.com/files/22/Honda-Civic-EG-Hatch-PNG-Isolated-Image.png" alt="" />
          </div>
          <hr className="bg-white my-5" />
          <section className="py-3 col-12 col-lg-6">
            <div className="d-flex align-items-center">
              <FontAwesomeIcon className="text-danger me-2" icon={faAnglesRight} size="2x" />
              <h2 className="text-light">Registre seu carro</h2>
            </div>
            <p className="text-light">Registre seu carro conosco e torne-o visível para potenciais compradores.</p>
            <NavLink to="/registerCars" className="btn btn-danger">Registrar Carro</NavLink>
          </section>
          <section className="py-3 col-12 col-lg-6">
            <div className="d-flex align-items-center">
              <FontAwesomeIcon className="text-danger me-2" icon={faSearch} size="2x" />
              <h2 className="text-light">Procurando um novo carro?</h2>
            </div>
            <p className="text-light">Explore nossa seleção de carros disponíveis para venda.</p>
            <NavLink to="/cars" className="btn btn-danger">Ver Carros Disponíveis</NavLink>
          </section>
          <section className="col-12 py-3">
            <div className="d-flex align-items-center">
              <FontAwesomeIcon className="text-danger me-2" icon={faCircleQuestion} size="2x" />
              <h2 className="text-light">Por que escolher o Car Connectors?</h2>
            </div>
            <ul>
              <li className="text-light">Ampla seleção de carros de diferentes marcas e modelos.</li>
              <li className="text-light">Registro fácil e rápido de carros para venda.</li>
              <li className="text-light">Interface amigável para facilitar a busca de carros desejados.</li>
              <li className="text-light">Serviço de suporte ao cliente para ajudá-lo em todas as etapas.</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
