import { useParams, useNavigate } from "react-router-dom";

function Detalle({
  vehiculos,
  setVehiculos,
  posiblesCompras,
  setPosiblesCompras
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const vehiculo = vehiculos.find((v) => v.id === parseInt(id));

  if (!vehiculo) return <p>Vehículo no encontrado</p>;

  function agregarACompras() {
    if (!posiblesCompras.includes(vehiculo.id)) {
      setPosiblesCompras([...posiblesCompras, vehiculo.id]);
    }
  }

  function eliminarVehiculo() {
    const confirmacion = confirm("¿Seguro que deseas eliminar este vehículo?");

    if (!confirmacion) return;

    const nuevoCatalogo = vehiculos.filter((v) => v.id !== vehiculo.id);

    setVehiculos(nuevoCatalogo);

    // también lo quitamos de posibles compras si estaba
    setPosiblesCompras(
      posiblesCompras.filter((id) => id !== vehiculo.id)
    );

    navigate("/");
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-5">Detalle del vehículo</h1>

      <img src={vehiculo.imagen} alt="" className="w-full max-w-md mb-5 rounded" />

      <p><strong>Marca:</strong> {vehiculo.marca}</p>
      <p><strong>Modelo:</strong> {vehiculo.modelo}</p>
      <p><strong>Año:</strong> {vehiculo.anio}</p>
      <p><strong>Precio:</strong> ${vehiculo.precio}</p>
      <p className="mb-5">{vehiculo.descripcion}</p>

      <div className="flex gap-3">
        <button
          onClick={agregarACompras}
          className="bg-green-500 text-white p-2 rounded"
        >
          Marcar como compra
        </button>

        <button
          onClick={eliminarVehiculo}
          className="bg-red-500 text-white p-2 rounded"
        >
          Eliminar vehículo
        </button>
      </div>
    </div>
  );
}

export default Detalle;