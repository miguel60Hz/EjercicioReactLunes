import { Link } from "react-router-dom"

const usuarios = [
  { id: 1, nombre: "Ana López", correo: "ana@correo.com" },
  { id: 2, nombre: "Carlos Pérez", correo: "carlos@correo.com" },
  { id: 3, nombre: "María Gómez", correo: "maria@correo.com" }
]

function Usuarios() {
  return (
    <div>
      <h1>Lista de Usuarios</h1>
      <ul>
        {usuarios.map(u => (
          <li key={u.id}>
            <Link to={`/usuarios/${u.id}`}>{u.nombre}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Usuarios
