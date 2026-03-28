import { useState } from "react";

function Agregar({ vehiculos, setVehiculos }) {
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    precio: "",
    anio: "",
    descripcion: "",
    imagen: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleImage(e) {
    const file = e.target.files[0];

    if (file) {
      const url = URL.createObjectURL(file);

      setForm({
        ...form,
        imagen: url
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nuevoVehiculo = {
      id: Date.now(),
      ...form,
      precio: parseInt(form.precio),
      anio: parseInt(form.anio),
      imagen: form.imagen || "https://via.placeholder.com/300x200?text=Vehiculo"
    };

    setVehiculos([...vehiculos, nuevoVehiculo]);

    setForm({
      marca: "",
      modelo: "",
      precio: "",
      anio: "",
      descripcion: "",
      imagen: ""
    });
  }

  return (
    <div>
      <h1 className="text-lg font-bold mb-5">Agregar vehículo</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        <input name="marca" placeholder="Marca" value={form.marca} onChange={handleChange} className="p-2 bg-gray-100" />
        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={handleChange} className="p-2 bg-gray-100" />
        <input name="precio" placeholder="Precio" value={form.precio} onChange={handleChange} className="p-2 bg-gray-100" />
        <input name="anio" placeholder="Año" value={form.anio} onChange={handleChange} className="p-2 bg-gray-100" />
        <textarea name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} className="p-2 bg-gray-100" />

        {/* NUEVO: subir imagen */}
              <label className="bg-blue-500 text-white p-2 rounded cursor-pointer text-center">
                  Seleccionar imagen
                  <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                      className="hidden"
                  />
              </label>

        {/* preview */}
        {form.imagen && (
          <img src={form.imagen} alt="preview" className="w-40 rounded" />
        )}

        <button className="bg-green-500 text-white p-2 rounded">
          Agregar
        </button>
      </form>
    </div>
  );
}

export default Agregar;