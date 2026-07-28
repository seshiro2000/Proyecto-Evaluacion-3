import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listarMascotas } from "../api/mascotasApi";
import { parseApiError } from "../utils/errorHandler";
import { esFavorito, alternarFavorito } from "../utils/favoritosStorage";
import MascotaCard from "../components/MascotaCard";
import AlertaError from "../components/AlertaError";
import Cargando from "../components/Cargando";


//Define estados locales para la lista de mascotas, 
//loaders, control de errores y un contador de versión favVersion 
//que fuerza el renderizado al presionar favoritos
export default function ListaMascotas() {
  const [mascotas, setMascotas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [favVersion, setFavVersion] = useState(0); // fuerza re-render tras alternar favorito


  //(useEffect): Hook de efecto que solicita la lista al cargarse el componente
  useEffect(() => {
    let activo = true;

    /**Patrón de limpieza (Cleanup Flag). Si el usuario abandona la página 
     *antes de que responda el servidor, asigna activo = false previniendo actualizaciones 
     de estado innecesarias o fugas de memoria */

    /**async/await: Imagina que vas a pedir una pizza por teléfono.
     * Con .then(), pides la pizza y mientras esperas te pones a saltar en un pie, 
     * pero escribes el código como una escalera interminable de notas que se vuelve súper difícil de leer.
     * Con async/await, le dices al código: "Oye, await (espera) 
     * a que llegue el repartidor con la pizza antes de poner la mesa".
     * La ventaja es que el código se lee ordenadito, de arriba hacia abajo, 
     * como si fuera una lista de tareas normales, sin enredarnos con tantas notas. */

    async function cargar() {
      try {
        //Llama al servicio de API para traer el catálogo
        const data = await listarMascotas();
        if (!activo) return;
        setMascotas(data);
        setError(null);
      } catch (err) {
        if (activo) setError(parseApiError(err));
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();

    /**Patrón de limpieza (Cleanup Flag). 
     * Si el usuario abandona la página antes de que responda 
     * el servidor, asigna activo = false previniendo actualizaciones 
     * de estado innecesarias o fugas de memoria */
    return () => {
      activo = false;
    };
  }, []);


    //Ejecuta la alternancia en localStorage e incrementa el contador favVersion 
    // para forzar un refresco inmediato de los estados de la interfaz
  function handleToggleFav(mascota) {
    alternarFavorito(mascota);
    setFavVersion((v) => v + 1);
  }

  return (
    <section>
      <div className="page-header">
        <h1>Mascotas en el refugio</h1>
        <p>
          Todas las fichas activas de MascotasApp. Toca una tarjeta para ver el detalle completo,
          o marca la estrella para guardarla en tus favoritos locales.
        </p>
      </div>

      <div style={{ marginBottom: 20 }}>
        <Link to="/mascotas/nueva" className="btn btn-primary">
          + Registrar mascota
        </Link>
      </div>

      <AlertaError error={error} />

      {cargando && <Cargando texto="Cargando mascotas…" />}

      {!cargando && !error && mascotas.length === 0 && (
        <p className="alerta-vacio">Todavía no hay mascotas registradas en el refugio.</p>
      )}

      {!cargando && mascotas.length > 0 && (
        <div className="card-grid" key={favVersion}>
          {mascotas.map((m) => (
            <MascotaCard
              key={m.id}
              mascota={m}
              esFav={esFavorito(m.id)}
              onToggleFav={handleToggleFav}
            />
          ))}
        </div>
      )}
    </section>
  );
}
