import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom"
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faHeart } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import './carsDetails.css'

interface Cars {
  id: string
  model: string
  img: string[]
  year: number
  value: number
  brand: string
  milaeage: number
  location: string
  favorite: string
  descrition: string
  whatsapp: number
}

export default function CarDetails() {

  const [favorited, setFavorited] = useState(false);
  const [loading, setLoading] = useState(false);

  const { id } = useParams();

  const [car, setCar] = useState<Cars>()

  const toggleFavorite = () => {
    setLoading(true);
    const method = favorited ? 'DELETE' : 'POST';

    axios({
      method,
      url: `http://localhost:3000/cars/${id}`,
    })
      .then(response => {
        if (response.status === 200) {
          setFavorited(!favorited);
        } else {
          // Lidar com erros de requisição
        }
      })
      .catch(error => {
        error
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    axios.get(`http://localhost:3000/cars/${id}`)
      .then(response => {
        setCar(response.data);
      })
      .catch(error => {
        console.error('Erro ao consumir API:', error);
      });
  }, [id]);
  

  return (
    <div className="w-100 h-100 bg-black d-flex justify-content-center align-items-center">
      <div className="p-5">
        <div className="border rounded card-detailsCar">
          <div id="carouselExampleFade" className="carousel slide carousel-fade" data-bs-ride='carousel'>
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img className="img-fluid w-100 d-block" src={car && car.img[0]} alt="" />
              </div>
            </div>
          </div>
          <div className="p-4 row">
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="text-danger fw-bold">{car && car.model}</h4>
              <button className="btn" onClick={toggleFavorite} disabled={loading}>
                {loading ? 'Carregando...' : (
                  <>
                    {favorited ? <FontAwesomeIcon icon={faHeart} color='#ff0000' size="2x" /> : <FontAwesomeIcon icon={faHeart} size="2x" color="#ffffff" />}
                  </>
                )}
              </button>
            </div>
            <div className="col-12 mt-4">
              <p className="text-light my-0">Localização:</p>
              <p className="fw-bold text-light my-0">{car && car.location}</p>
            </div>
            <div className="col-12 col-md-3 mt-3">
              <p className="text-light my-0">Marca:</p>
              <p className="fw-bold text-light my-0">{car && car.brand}</p>
            </div>
            <div className="col-12 col-md-3 mt-3">
              <p className="text-light my-0">Valor:</p>
              <p className="fw-bold text-light my-0">R$ {car && car.value}</p>
            </div>
            <div className="col-12 col-md-3 mt-3">
              <p className="text-light my-0">Ano:</p>
              <p className="fw-bold text-light my-0">{car && car.year}</p>
            </div>
            <div className="col-12 col-md-3 mt-3">
              <p className="text-light my-0">Km:</p>
              <p className="fw-bold text-light my-0">{car && car.milaeage}</p>
            </div>
            <hr className="mt-3 bg-light" />
            <div className="col-12 col-md-7 mt-3">
              <p className="text-light my-0">Descrição:</p>
              <p className="fw-bold text-light my-0">{car && car.descrition}</p>
            </div>
            <div className="col-12 col-md-5 mt-3">
              <p className="text-light my-0">WhatsApp para contato:</p>
              <div className="py-2">
                <NavLink className='mt-1' to={`https://wa.me/55${car?.whatsapp}`}><FontAwesomeIcon color="#00ff00" icon={faWhatsapp} size="2x" /></NavLink>
              </div>
            </div>
            <div className="col-12 col-md-6 mt-3">
              <NavLink className='btn btn-light' to='/cars' >Volta <FontAwesomeIcon icon={faArrowLeft} /></NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
