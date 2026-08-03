import { useState } from "react"
import { useNavigate } from "react-router-dom"

const vehiculos = [
  { placa: "ABC123", marca: "Renault", modelo: "Logan", color: "Gris", anio: 2020 },
  { placa: "DEF456", marca: "Chevrolet", modelo: "Spark", color: "Rojo", anio: 2018 },
  { placa: "GHI789", marca: "Toyota", modelo: "Corolla", color: "Negro", anio: 2022 }
]

function ConsultaVehiculo() {
  const [placa, setPlaca] = useState(vehiculos[0].placa)
  const navigate = useNavigate()

  function consultar(e) {
    e.preventDefault()
    navigate(`/vehiculos/${placa}`)
  }

  return (
    <div>
      <h1>Consulta de Vehículos</h1>
      <p>Selecciona una placa y pulsa el botón:</p>
      <form onSubmit={consultar}>
        <select value={placa} onChange={e => setPlaca(e.target.value)}>
          {vehiculos.map(v => (
            <option key={v.placa} value={v.placa}>{v.placa}</option>
          ))}
        </select>
        <button>Consultar</button>
      </form>
    </div>
  )
}
export default ConsultaVehiculo
