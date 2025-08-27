import { NavLink, useNavigate } from "react-router-dom";
import Logo from '../../assets/images/Logo.png'
import './register.css'
import { useState } from "react";
import { Input } from "../../components/input";
import { Button } from "../../components/button";
import useAuth from "../../hooks/useAuth";

export default function Register() {

  const [email, setEmail] = useState('')
  const [emailConf, setEmailConf] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const { signup } = useAuth()

  const handleRegister = () => {
    if (!email || !emailConf || !senha) {
      setError('Preencha todos os campos')
      return
    } else if (email !== emailConf) {
      setError('Os e-mails não são iguais')
      return
    }

    const res = signup( email, senha )

    if (res) {
      setError(res)
      return
    }

    alert('Usuário cadastrado com sucesso!')
    navigate('/login')

  }

  return (
    <main className="bg-black p-3 main-register">
      <img className="img-fluid" src={Logo} alt="" />
      <div className="border container-sm w-auto h-auto div-register border-2">
        <h2 className="p-3 text-center text-light mx-5">Cadastre-se</h2>
        <form className="d-flex flex-column">
          <label className="px-2 py-1 text-light fw-bold">E-mail:</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError('') }}
            />
          <label className="px-2 py-1 text-light fw-bold">Confirmar e-mail:</label>
          <Input
            type="email"
            value={emailConf}
            onChange={(e) => { setEmailConf(e.target.value); setError('') }}
            />
          <label className="px-2 py-1 text-light fw-bold">Senha:</label>
          <Input
            type="password"
            value={senha}
            onChange={(e) => { setSenha(e.target.value); setError('') }}
            />
          <p className="text-danger p-2 fw-bold">{error}</p>
          <Button Type='button' Text='Cadastrar' onClick={handleRegister} />
          <p className="text-light text-center p-2">Ja tem uma conta? <NavLink className='text-danger' to='/login'>Entre</NavLink></p>
        </form>
      </div>
    </main>
  )
}
