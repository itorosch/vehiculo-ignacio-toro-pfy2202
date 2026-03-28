import { useState } from 'react';
import Menu from './components/Menu';
import AppRoutes from './components/AppRoutes';

function App() {
  const [vehiculos, setVehiculos] = useState([
    {
      id: 1,
      marca: 'Toyota',
      modelo: 'Corolla Cross',
      precio: 24990000,
      anio: 2023,
      descripcion: 'SUV automática, ideal para ciudad y viajes.',
      imagen: "/img/toyota.jpg"
    },
    {
      id: 2,
      marca: 'Hyundai',
      modelo: 'Tucson',
      precio: 27990000,
      anio: 2022,
      descripcion: 'SUV espaciosa, cómoda y familiar.',
      imagen: "/img/hyundai.jpg"
    },
    {
      id: 3,
      marca: 'Kia',
      modelo: 'Sportage',
      precio: 26990000,
      anio: 2024,
      descripcion: 'Diseño moderno, gran equipamiento y buen rendimiento.',
      imagen: "/img/kia.jpg"
    },
    {
      id: 4,
      marca: 'Mazda',
      modelo: 'CX-5',
      precio: 30990000,
      anio: 2023,
      descripcion: 'SUV premium con excelente diseño interior.',
      imagen: "/img/mazda.jpg"
    },
    {
      id: 5,
      marca: 'Chevrolet',
      modelo: 'Tracker',
      precio: 21990000,
      anio: 2021,
      descripcion: 'Vehículo versátil, económico y práctico.',
      imagen: "/img/chevrolet.jpg"
    }
  ]);

  const [posiblesCompras, setPosiblesCompras] = useState([]);

  return (
    <div className="flex flex-col min-h-screen justify-between">
      <header className="text-3xl md:text-4xl font-extrabold p-5 bg-blue-400">
        Venta de Vehículos
      </header>

      <main className="flex flex-col md:flex-row flex-1">
        <Menu />
        <div className="w-full md:w-2/3 p-5">
          <AppRoutes
            vehiculos={vehiculos}
            setVehiculos={setVehiculos}
            posiblesCompras={posiblesCompras}
            setPosiblesCompras={setPosiblesCompras}
          />
        </div>
      </main>

      <footer className="p-5 bg-black text-white font-bold">
        Ignacio Toro - PFY2202
      </footer>
    </div>
  );
}

export default App;