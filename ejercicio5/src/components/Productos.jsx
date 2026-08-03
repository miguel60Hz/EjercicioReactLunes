import { Link } from "react-router-dom"

const productos = [
  { codigo: "P001", nombre: "Smartphone", precio: 3000, stock: 25 },
  { codigo: "P002", nombre: "Tablet", precio: 1800, stock: 12 },
  { codigo: "P003", nombre: "Auriculares", precio: 250, stock: 50 },
  { codigo: "P004", nombre: "Monitor", precio: 1200, stock: 8 }
]

function Productos() {
  return (
    <div>
      <h1>Catálogo de Productos</h1>
      <ul>
        {productos.map(p => (
          <li key={p.codigo}>
            <Link to={`/productos/${p.codigo}`}>{p.nombre}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Productos
