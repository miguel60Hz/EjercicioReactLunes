import { Link } from "react-router-dom"

const productos = [
  { id: 1, nombre: "Portátil", precio: 2500 },
  { id: 2, nombre: "Teclado", precio: 120 },
  { id: 3, nombre: "Mouse", precio: 80 }
]

function Productos() {
  return (
    <div>
      <h1>Lista de Productos</h1>
      <ul>
        {productos.map(p => (
          <li key={p.id}>
            <Link to={`/productos/${p.id}`}>{p.nombre}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Productos
