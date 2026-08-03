import { Link, useParams } from "react-router-dom"

const vehiculos = [
  { placa: "ABC123", marca: "Renault", modelo: "Logan", color: "Gris", anio: 2020 },
  { placa: "DEF456", marca: "Chevrolet", modelo: "Spark", color: "Rojo", anio: 2018 },
  { placa: "GHI789", marca: "Toyota", modelo: "Corolla", color: "Negro", anio: 2022 }
]

function VehiculoDetalle() {
  const { placa } = useParams()
  const vehiculo = vehiculos.find(v => v.placa === placa)

  if (!vehiculo) return <p>Vehículo no encontrado</p>

  return (
    <div>
      <h2>Vehículo {vehiculo.placa}</h2>
      <p>Marca: {vehiculo.marca}</p>
      <p>Modelo: {vehiculo.modelo}</p>
      <p>Color: {vehiculo.color}</p>
      <p>Año: {vehiculo.anio}</p>
      <Link to="/vehiculos">Volver</Link>
    </div>
  )
}
export default VehiculoDetalle
