import { Link } from "react-router-dom"
import empresas from "../data/empresas"

function Empresas() {
  return (
    <div>
      <h1>Lista de Empresas</h1>
      <ul>
        {empresas.map(e => (
          <li key={e.id}>
            <Link to={`/empresas/${e.id}`}>{e.nombre}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Empresas
