import { useState } from "react";
import { Link } from "react-router-dom";

function Catalogo({ vehiculos, posiblesCompras, setPosiblesCompras }) {
  const [filtro, setFiltro] = useState("");

  const vehiculosDisponibles = vehiculos.filter(
    (v) => !posiblesCompras.includes(v.id)
  );

  const vehiculosFiltrados = vehiculosDisponibles.filter((v) =>
    v.marca.toLowerCase().includes(filtro.toLowerCase())
  );

  function agregarACompras(id) {
    if (!posiblesCompras.includes(id)) {
      setPosiblesCompras([...posiblesCompras, id]);
    }
  }

  return (
    <>
      <h1 className="text-lg font-bold mb-5">Inventario</h1>

      <input
        placeholder="Filtrar por marca..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        className="bg-gray-100 p-2 mb-5 w-full"
      />

      <div className="flex flex-wrap">
        {vehiculosFiltrados.length > 0 ? (
          vehiculosFiltrados.map((v) => (
            <div
              key={v.id}
              className="w-[220px] border p-3 m-3 rounded text-center"
            >
              <img
                src={v.imagen}
                alt={`${v.marca} ${v.modelo}`}
                className="w-full rounded mb-2"
              />
              <p className="font-bold">{v.marca}</p>
              <p>{v.modelo}</p>
              <p>${v.precio}</p>
              <p>{v.anio}</p>

              <div className="flex flex-col gap-2 mt-3">
                <Link
                  to={`/detalle/${v.id}`}
                  className="bg-gray-700 text-white p-1 rounded"
                >
                  Ver detalle
                </Link>

                <button
                  onClick={() => agregarACompras(v.id)}
                  className="bg-blue-500 text-white p-1 rounded"
                >
                  Marcar como compra
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No hay vehículos disponibles.</p>
        )}
      </div>
    </>
  );
}

export default Catalogo;