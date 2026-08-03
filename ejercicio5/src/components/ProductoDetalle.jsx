import { Link, useParams } from "react-router-dom"

const productos = [
  { codigo: "P001", nombre: "Smartphone", precio: 3000, stock: 25 },
  { codigo: "P002", nombre: "Tablet", precio: 1800, stock: 12 },
  { codigo: "P003", nombre: "Auriculares", precio: 250, stock: 50 },
  { codigo: "P004", nombre: "Monitor", precio: 1200, stock: 8 }
]

function ProductoDetalle() {
  const { codigo } = useParams()
  const producto = productos.find(p => p.codigo === codigo)

  if (!producto) return <p>Producto no encontrado</p>

  return (
    <div>
      <h2>Detalle del producto</h2>
      <p>Código: {producto.codigo}</p>
      <p>Nombre: {producto.nombre}</p>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>
      <Link to="/productos">Volver</Link>
    </div>
  )
}
export default ProductoDetalle
