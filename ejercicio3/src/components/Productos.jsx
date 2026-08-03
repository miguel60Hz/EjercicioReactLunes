import { Link, useParams } from "react-router-dom"

const productos = [
  { id: 1, nombre: "Portátil", categoria: "Electrónica", precio: 2500 },
  { id: 2, nombre: "Teclado", categoria: "Electrónica", precio: 120 },
  { id: 3, nombre: "Camiseta", categoria: "Ropa", precio: 40 },
  { id: 4, nombre: "Jeans", categoria: "Ropa", precio: 60 },
  { id: 5, nombre: "Sofá", categoria: "Hogar", precio: 900 }
]

function Productos() {
  const { categoria } = useParams()
  const productosFiltrados = categoria
    ? productos.filter(p => p.categoria === categoria)
    : productos

  return (
    <div>
      <h1>Catálogo de Productos</h1>
      <nav>
        <Link to="/productos">Todos</Link> |
        <Link to="/productos/Electrónica">Electrónica</Link> |
        <Link to="/productos/Ropa">Ropa</Link> |
        <Link to="/productos/Hogar">Hogar</Link>
      </nav>
      <h2>{categoria ? `Categoría: ${categoria}` : "Todos los productos"}</h2>
      <ul>
        {productosFiltrados.map(p => (
          <li key={p.id}>{p.nombre} - {p.categoria} - ${p.precio}</li>
        ))}
      </ul>
    </div>
  )
}
export default Productos
