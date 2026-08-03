import { Link, useParams } from "react-router-dom"

const usuarios = [
  { id: 1, nombre: "Ana López", correo: "ana@correo.com" },
  { id: 2, nombre: "Carlos Pérez", correo: "carlos@correo.com" },
  { id: 3, nombre: "María Gómez", correo: "maria@correo.com" }
]

function UsuarioDetalle() {
  const { id } = useParams()
  const usuario = usuarios.find(u => u.id === Number(id))

  if (!usuario) return <p>Usuario no encontrado</p>

  return (
    <div>
      <h2>Detalle del usuario</h2>
      <p>Nombre: {usuario.nombre}</p>
      <p>Correo: {usuario.correo}</p>
      <Link to="/usuarios">Volver</Link>
    </div>
  )
}
export default UsuarioDetalle
