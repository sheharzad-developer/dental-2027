import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AdminAppointments from './pages/AdminAppointments'
import { About, Appointment, Contact, DoctorProfile, Doctors, Gallery, Home, NotFound, Privacy, Terms } from './pages'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:slug" element={<DoctorProfile />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/admin/appointments" element={<AdminAppointments />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
