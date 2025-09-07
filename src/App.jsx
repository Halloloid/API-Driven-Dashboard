import React from 'react'
import { Route, Routes } from 'react-router'
import WeatherDashboard from './Screens/WeatherDashboard'
import CryptoCurrencyDashboard from './Screens/CryptoCurrencyDashboard'
import Layout from './Layout'
import Home from './Screens/Home'

const App = () => {

  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/weather' element={<WeatherDashboard/>} />
        <Route path='/crypto' element={<CryptoCurrencyDashboard/>} />
      </Routes> 
    </Layout>
  )
}

export default App