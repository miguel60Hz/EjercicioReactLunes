import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Usuarios from './components/Usuarios'
import UsuarioDetalle from './components/UsuarioDetalle'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Usuarios />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/usuarios/:id" element={<UsuarioDetalle />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
