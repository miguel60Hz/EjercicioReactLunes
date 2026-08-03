import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Productos from './components/Productos'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Productos />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:categoria" element={<Productos />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
