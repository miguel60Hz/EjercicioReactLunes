import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Menu from './components/Menu'
import Inicio from './components/Inicio'
import Productos from './components/Productos'
import Acerca from './components/Acerca'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/acerca" element={<Acerca />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
