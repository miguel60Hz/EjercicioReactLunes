import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import ConsultaVehiculo from './components/ConsultaVehiculo'
import VehiculoDetalle from './components/VehiculoDetalle'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ConsultaVehiculo />} />
          <Route path="/vehiculos" element={<ConsultaVehiculo />} />
          <Route path="/vehiculos/:placa" element={<VehiculoDetalle />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
