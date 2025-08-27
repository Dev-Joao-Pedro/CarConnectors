import Logo from '../../assets/images/Logo.png'
import './login.css'
import { Input } from '../../components/input'
import { useState } from 'react'
import { Button } from '../../components/button'
import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

export default function Login() {
  const { signin } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {

    if (!email || !senha) {
      setError('Preencha todos os campos')
      return
    }

    const res = signin(email, senha)

    if (res) {
      setError(res)
      return
    }

    navigate('/')

  }

  return (
    <main className="bg-black p-3 main-register">
      <img className='img-fluid' src={Logo} alt="" />
      <div className="border container-sm div-register w-auto border-2">
        <h4 className="p-3 text-center text-light">Bem vindo de volta!</h4>
        <form className="d-flex flex-column">
          <label className="px-2 text-light fw-bold">E-mail:</label>
          <Input
            type='email'
            value={email}
            onChange={(e) => [setEmail(e.target.value), setError('')]}
          />
          <label className="px-2 text-light fw-bold">Senha:</label>
          <Input
            type='password'
            value={senha}
            onChange={(e) => [setSenha(e.target.value), setError('')]}
          />
          <p className='text-danger p-2 fw-bold'>{error}</p>
          <Button Type='button' Text='Entrar' onClick={handleLogin} />
          <p className="text-light text-center p-2">Não tem uma conta? <NavLink className='text-danger' to='/register'>Cadastre-se e comece!</NavLink></p>
        </form>
      </div>
    </main>
  )
}
