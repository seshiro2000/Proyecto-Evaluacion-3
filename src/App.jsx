import { Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import ListaMascotas from "./pages/ListaMascotas";
import DetalleMascota from "./pages/DetalleMascota";
import NuevaMascota from "./pages/NuevaMascota";
import EditarMascota from "./pages/EditarMascota";
import Favoritos from "./pages/Favoritos";

/**Importa las herramientas de rutas de react-router-dom y todos los componentes visuales y páginas del proyecto */


export default function App() {
  /**Define y exporta el componente principal de la aplicación */


  return (

    <div className="app-shell">
      {/**Define y exporta el componente principal de la aplicación */}

      <TopBar />
      {/**Renderiza la barra superior de navegación de manera fija */}


      <main>
        {/**Contenedor semántico HTML5 para el contenido variable de las páginas */}
        

        <Routes>
          {/**Agrupa las definiciones de rutas de la aplicación */}
          
          <Route path="/" element={<ListaMascotas />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/mascotas/nueva" element={<NuevaMascota />} />
          <Route path="/mascotas/:id" element={<DetalleMascota />} />
          <Route path="/mascotas/:id/editar" element={<EditarMascota />} />

          {/**Ruta comodín que se activa si la URL escrita no coincide con ninguna anterior, mostrando un mensaje de error 404 personalizado */}
          <Route
            path="*"
            element={
              <div className="alerta-vacio">
                Esta página no existe. Vuelve al{" "}
                <a href="/" style={{ color: "var(--accent)" }}>
                  refugio
                </a>
                .
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
