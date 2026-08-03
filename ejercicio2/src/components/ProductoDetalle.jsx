import { Link, useParams } from "react-router-dom"

const productos = [
  { id: 1, nombre: "Portátil", precio: 2500 },
  { id: 2, nombre: "Teclado", precio: 120 },
  { id: 3, nombre: "Mouse", precio: 80 }
]

function ProductoDetalle() {
  const { id } = useParams()
  const producto = productos.find(p => p.id === Number(id))

  if (!producto) return <p>Producto no encontrado</p>

  return (
    <div>
      <h2>Detalle del producto</h2>
      <p>Nombre: {producto.nombre}</p>
      <p>Precio: ${producto.precio}</p>
      <Link to="/productos">Volver</Link>
    </div>
  )
}
export default ProductoDetalle
