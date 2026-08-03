import { Link, useParams, useSearchParams } from "react-router-dom"

const ciudades = [
  { id: 1, nombre: "Cali", poblacion: 2200000 },
  { id: 2, nombre: "Bogotá", poblacion: 7900000 },
  { id: 3, nombre: "Medellín", poblacion: 2500000 }
]

function CiudadDetalle() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const modo = searchParams.get("modo")
  const ciudad = ciudades.find(c => c.id === Number(id))

  if (!ciudad) return <p>Ciudad no encontrada</p>

  return (
    <div>
      <h2>Detalle de la ciudad</h2>
      {modo === "compacto" ? (
        <p>{ciudad.nombre}</p>
      ) : (
        <div>
          <p>Nombre: {ciudad.nombre}</p>
          <p>Población: {ciudad.poblacion}</p>
        </div>
      )}
      <Link to="/ciudades">Volver</Link>
    </div>
  )
}
export default CiudadDetalle
