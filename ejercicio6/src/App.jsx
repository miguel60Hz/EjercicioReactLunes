import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Ciudades from './components/Ciudades'
import CiudadDetalle from './components/CiudadDetalle'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Ciudades />} />
          <Route path="/ciudades" element={<Ciudades />} />
          <Route path="/ciudades/:id" element={<CiudadDetalle />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
