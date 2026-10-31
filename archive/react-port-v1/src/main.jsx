import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './styles/style.css'
import './styles/responsive.css'
import './styles/effects.css'
import 'swiper/css/bundle'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Doctors from './pages/Doctors'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import AdminAppointments from './pages/AdminAppointments'
import NotFound from './pages/NotFound'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/admin/appointments" element={<AdminAppointments />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
