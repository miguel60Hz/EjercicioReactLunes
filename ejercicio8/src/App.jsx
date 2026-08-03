import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Empresas from './components/Empresas'
import Empresa from './components/Empresa'
import EmpresaInfo from './components/EmpresaInfo'
import Sedes from './components/Sedes'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Empresas />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/empresas/:id" element={<Empresa />}>
            <Route index element={<EmpresaInfo />} />
            <Route path="sedes" element={<Sedes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
