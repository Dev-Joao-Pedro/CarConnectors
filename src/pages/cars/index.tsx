import { faArrowRight, faHeart, faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import './cars.css'

interface Cars {
  id: number
  model: string
  img: string
  year: number
  value: number
  location: string
}

export default function Cars() {

  const [favorited, setFavorited] = useState(false);

  const [busca, setBusca] = useState('')

  const [cars, setCars] = useState<Cars[]>([]);

  const buscarLowerCase = busca.toLowerCase()

  const CarsFiltrados = cars.filter(car => car.model.toLowerCase().includes(buscarLowerCase))

  const toggleFavorite = () => {
    setFavorited(true);
  };

  useEffect(() => {
    axios.get<Cars[]>('http://localhost:3000/cars')
      .then(response => {
        setCars(response.data);
      })
      .catch(error => {
        console.error('Erro ao consumir API:', error);
      });
  }, []);

  return (
    <div className="bg-black p-3">
      <div className="d-flex p-5 d-flex flex-column">
        <h1 className="text-light col-12 text-center p-3">Catálogo</h1>
        <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center">
          <div className="d-flex w-100 justify-content-center align-items-center">
            <FontAwesomeIcon icon={faSearch} color="#ffffff" className="px-2" />
            <input className="form-control border border-1 border-danger input-cars" value={busca} onChange={(e) => setBusca(e.target.value)} type="search" />
          </div>
          <div className="d-flex w-75 align-items-center p-4">
            <NavLink to='/registerCars' className="btn btn-outline-danger w-100">Adicione seu carro</NavLink>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-around p-2">
        <div className="row gx-md-4 gy-3 w-100">
          {
            cars && CarsFiltrados.map((car) => (
              <div className="col-12 col-md-6 col-lg-4" key={car.id}>
                <div className="rounded div-card w-100 h-100 d-flex flex-column">
                  <NavLink to={`/cars/${car.id}`}>
                    <img className="card-img-top img-fluid" src={car.img} alt="" />
                  </NavLink>
                  <div className="mt-3 card-body w-100 flex-grow-1">
                    <h5 className="text-light my-1 mt-2 px-2 fw-bold">{car.model}</h5>
                    <p className="text-light my-1 px-2">{car.year}</p>
                    <hr />
                    <div className="d-flex justify-content-between align-items-center p-1">
                      <h5 className="text-light px-2">R$ {car.value}</h5>
                      <p className="text-light px-2">{car.location}</p>
                    </div>
                  </div>
                  <div className="text-start d-flex justify-content-between align-items-center p-3">
                    <NavLink to={`/cars/${car.id}`} className="btn text-light">
                      Ver Detalhes <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                    <div className="rounded-circle border mb-3">
                      <button type="submit" className="btn" onClick={toggleFavorite} disabled={favorited}>
                        {favorited ? (
                          <FontAwesomeIcon icon={faHeart} color="#ff0000" />
                        ) : (
                          <FontAwesomeIcon icon={faHeart} color="#ffffff" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

            ))
          }
        </div>
      </div>
    </div>
  )
}
