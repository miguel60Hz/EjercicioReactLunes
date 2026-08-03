import { Link, Outlet, useParams } from "react-router-dom"
import empresas from "../data/empresas"

function Empresa() {
  const { id } = useParams()
  const empresa = empresas.find(e => e.id === Number(id))

  if (!empresa) return <p>Empresa no encontrada</p>

  return (
    <div>
      <h1>{empresa.nombre}</h1>
      <nav>
        <Link to=".">Información</Link> |
        <Link to="sedes">Sedes</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  )
}
export default Empresa
