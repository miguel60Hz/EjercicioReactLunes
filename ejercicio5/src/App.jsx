import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Productos from './components/Productos'
import ProductoDetalle from './components/ProductoDetalle'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Productos />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:codigo" element={<ProductoDetalle />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
