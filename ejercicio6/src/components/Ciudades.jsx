import { Link } from "react-router-dom"

const ciudades = [
  { id: 1, nombre: "Cali", poblacion: 2200000 },
  { id: 2, nombre: "Bogotá", poblacion: 7900000 },
  { id: 3, nombre: "Medellín", poblacion: 2500000 }
]

function Ciudades() {
  return (
    <div>
      <h1>Lista de Ciudades</h1>
      <ul>
        {ciudades.map(c => (
          <li key={c.id}>
            <Link to={`/ciudades/${c.id}`}>{c.nombre}</Link>
            {" - "}
            <Link to={`/ciudades/${c.id}?modo=compacto`}>modo compacto</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Ciudades
