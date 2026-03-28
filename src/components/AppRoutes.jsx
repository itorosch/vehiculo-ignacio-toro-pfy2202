import { Routes, Route } from 'react-router-dom';
import Catalogo from '../pages/Catalogo';
import Favoritos from '../pages/Favoritos';
import Detalle from '../pages/Detalle';
import Agregar from '../pages/Agregar';

function AppRoutes({
  vehiculos,
  setVehiculos,
  posiblesCompras,
  setPosiblesCompras
}) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Catalogo
            vehiculos={vehiculos}
            posiblesCompras={posiblesCompras}
            setPosiblesCompras={setPosiblesCompras}
          />
        }
      />

      <Route
        path="/favoritos"
        element={
          <Favoritos
            vehiculos={vehiculos}
            setVehiculos={setVehiculos}
            posiblesCompras={posiblesCompras}
            setPosiblesCompras={setPosiblesCompras}
          />
        }
      />

      <Route
        path="/detalle/:id"
        element={
          <Detalle
            vehiculos={vehiculos}
            setVehiculos={setVehiculos}
            posiblesCompras={posiblesCompras}
            setPosiblesCompras={setPosiblesCompras}
          />
        }
      />

      <Route
        path="/agregar"
        element={
          <Agregar
            vehiculos={vehiculos}
            setVehiculos={setVehiculos}
          />
        }
      />
    </Routes>
  );
}

export default AppRoutes;