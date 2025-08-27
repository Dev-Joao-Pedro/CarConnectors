import './App.css'
import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/home'
import Cars from './pages/cars'
import Register from './pages/register'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import { Layout } from './components/layouts'
import CarDetails from './pages/carsDetails'
import RegisterCars from './pages/registerCars'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/cars',
        element: <Cars />
      },
      {
        path: '/cars/:id',
        element: <CarDetails />
      },
      {
        path: '/registerCars',
        element: <RegisterCars />
      }
    ]
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  }
])