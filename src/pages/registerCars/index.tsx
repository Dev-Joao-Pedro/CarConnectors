import { faArrowLeft, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";

export default function RegisterCars() {

  const user = localStorage.getItem('user_token')

  type CarData = {
    img: string[];
    brand: string;
    model: string;
    year: string;
    milaeage: string;
    value: string;
    location: string;
    favorite: boolean;
    descrition: string;
    whatsapp: string;
  };

  const [data, setData] = useState<CarData>({
    img: [],
    brand: '',
    model: '',
    year: '',
    milaeage: '',
    value: '',
    location: '',
    favorite: false,
    descrition: '',
    whatsapp: ''
  })

  const [successMessage, setSuccessMessage] = useState<string>('')

  const redirectToAnotherPage = () => {
    window.location.href = '/cars';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData(prevData => ({
      ...prevData,
      [name]: value
    }));
  
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      const response = await axios.post('http://localhost:3000/cars', data)
      console.log('resgitro bem-sucedido', response.data)
      setSuccessMessage('Registro realizado com sucesso!');
      redirectToAnotherPage()
    } catch {
      console.error('Error ao registrar')
    }
  }

  return (
    <div className="bg-black p-3">
      <h2 className="text-light p-3">Adicione seu carro</h2>
      <div className="p-3">
        <form className="row" onSubmit={handleSubmit}>
          <div className="col-12 col-lg-8 p-2">
            <label className="text-light py-1">Adicione o link da imagem do carro:</label>
            <input
              className="form-control"
              type="text"
              name="img"
              value={data.img.join(", ")} // mostra como string no input
              onChange={(e) => {
                // divide em array, mesmo que seja só 1 link
                const links = e.target.value.split(",").map(link => link.trim());
                setData(prevData => ({
                  ...prevData,
                  img: links
                }));
              }}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Marca:</label>
            <input
              className="form-control"
              type="text"
              name="brand"
              value={data.brand}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Modelo:</label>
            <input
              className="form-control"
              type="text"
              name="model"
              value={data.model}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Km:</label>
            <input
              className="form-control"
              type="number"
              name="milaeage"
              value={data.milaeage}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Ano:</label>
            <input
              className="form-control"
              type="number"
              name="year"
              value={data.year}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Valor:</label>
            <input
              className="form-control"
              type="text"
              name="value"
              value={data.value}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Localização:</label>
            <input
              className="form-control"
              type="text"
              name="location"
              value={data.location}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">Descrição:</label>
            <input
              className="form-control"
              type="text"
              name="descrition"
              value={data.descrition}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 col-lg-6 p-2">
            <label className="text-light py-1">WhatsApp:</label>
            <input
              className="form-control"
              type="number"
              name="whatsapp"
              value={data.whatsapp}
              onChange={handleChange}
              required
            />
          </div>
          {user ? (
            <div className="p-2 d-flex">
              <button className="btn btn-light" type="submit"><FontAwesomeIcon icon={faPlus} /></button>
              <NavLink className='btn btn-light ms-2' to='/cars' >Volta <FontAwesomeIcon icon={faArrowLeft} /></NavLink>
              {successMessage && <p className="p-2 text-success">{successMessage}</p>}
            </div>
          ) : (
            <p className="p-2 text-light fw-bold">Você não está logado no nosso site, para adicionar seu carro <NavLink className='text-danger' to='/login'>faça login</NavLink></p>
          )}
        </form>
      </div>
    </div>
  )
}
