import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Container from './components/home/Container'
import Shop from './pages/Shop'
import Navbar from './components/navbar/Navbar'
import Login from './pages/Login'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import About from './pages/About'
import Footer from './components/home/Footer'
import Subscribe from './components/home/Subscribe'
import Collections from './pages/Collections'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Order from './pages/Order'
import Profile from './pages/Profile'
import Checkout from './pages/Checkout'

const App = () => {

  const location = useLocation();
  const hidenavbar = location.pathname === '/login';


  return (
    <div>
      {!hidenavbar && <Navbar />}
      <ToastContainer position='top-right' autoClose={2000} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/collections' element={<Collections />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/orders' element={<Order />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/checkout' element={<Checkout />} />

      </Routes>
      <Subscribe />
      <Footer />
    </div>
  )
}

export default App