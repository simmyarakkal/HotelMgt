import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './common/Pages/Home'
import Contact from './common/Pages/Contact'
import Pnf from './common/Pages/Pnf'
import PreLoader from './common/Pages/PreLoader'
import Header from './common/Components/Header'
import Auth from './common/Pages/Auth'
import './index.css'
import './App.css'
import { ToastContainer } from 'react-toastify'
import AdminDashboard from './Admin/Pages/AdminDashboard'
import AdminHotels from './Admin/Pages/AdminHotels'
import HotelDetails from './common/Pages/HotelDetails'
import History from './common/Pages/History'
import AllHotels from './common/Pages/AllHotels'
import About from './common/Pages/About'
import AdminBookings from './Admin/Pages/AdminBookings'
function App() {

  const [loading, setLoading] = useState(true)
  useEffect(
    () => {
      setInterval(() => {
        setLoading(false)
      }, 5000);
    }, []
  )
  return (
    <>
      <Routes>
        <Route path='/' element={loading ? < PreLoader /> : <Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/hotel-details/:id' element={<HotelDetails />} />
        <Route path='/history' element={<History />} />
        <Route path='/all-hotel' element={<AllHotels />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/*' element={<Pnf />} />
 <Route path='/about' element={<About/>} />
        {/* admin */}

        <Route path='/admin-dasboard' element={<AdminDashboard />} />
        <Route path='/admin-hotels' element={<AdminHotels />} />
        <Route path='/admin-booking' element={<AdminBookings />} />
      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        theme="colored"

      />
    </>

  )
}

export default App
