import { useParams } from "react-router-dom"
import empresas from "../data/empresas"

function EmpresaInfo() {
  const { id } = useParams()
  const empresa = empresas.find(e => e.id === Number(id))

  if (!empresa) return <p>Empresa no encontrada</p>

  return (
    <div>
      <h2>Información</h2>
      <p>Nombre: {empresa.nombre}</p>
      <p>NIT: {empresa.nit}</p>
    </div>
  )
}
export default EmpresaInfo
