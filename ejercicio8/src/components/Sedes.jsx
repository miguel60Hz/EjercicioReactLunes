import { Link, useParams } from "react-router-dom"
import empresas from "../data/empresas"

function Sedes() {
  const { id } = useParams()
  const empresa = empresas.find(e => e.id === Number(id))

  if (!empresa) return <p>Empresa no encontrada</p>

  return (
    <div>
      <h2>Sedes de {empresa.nombre}</h2>
      <ul>
        {empresa.sedes.map((s, i) => (
          <li key={i}>{s.nombre} - {s.ciudad}</li>
        ))}
      </ul>
      <Link to={`/empresas/${id}`}>Volver</Link>
    </div>
  )
}
export default Sedes
