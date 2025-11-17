import './App.css'
import Navbar from "./components/Navbar"
import Home from "./components/Hero"
import Service from './components/Service'
import About from './components/About'
// import BookRide from './components/BookRide'

import { Routes, Route } from "react-router-dom"
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about-us" element={<About />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
