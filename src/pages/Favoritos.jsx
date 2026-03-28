function Favoritos({
  vehiculos,
  setVehiculos,
  posiblesCompras,
  setPosiblesCompras
}) {
  const vehiculosPosiblesCompra = vehiculos.filter((v) =>
    posiblesCompras.includes(v.id)
  );

  function quitarDePosiblesCompras(id) {
    setPosiblesCompras(posiblesCompras.filter((item) => item !== id));
  }

  return (
    <>
      <h1 className="text-lg font-bold mb-5">Posibles compras</h1>

      {vehiculosPosiblesCompra.length > 0 ? (
        vehiculosPosiblesCompra.map((v) => (
          <div
            key={v.id}
            className="flex flex-col md:flex-row border p-3 rounded mb-3 gap-3 md:items-center"
          >
            <div className="md:w-1/4">
              <img src={v.imagen} alt="" className="w-full rounded" />
            </div>

            <div className="md:w-2/4">
              <p className="font-bold">{v.marca} {v.modelo}</p>
              <p>Año: {v.anio}</p>
              <p>Precio: ${v.precio}</p>
              <p>{v.descripcion}</p>
            </div>

            <div className="md:w-1/4">
              <button
                onClick={() => quitarDePosiblesCompras(v.id)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold rounded-lg p-2 w-full"
              >
                Quitar
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No hay vehículos marcados como posible compra.</p>
      )}
    </>
  );
}

export default Favoritos;