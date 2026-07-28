import { useState } from "react";
import { Link } from "react-router-dom";
import { leerFavoritos, quitarFavorito } from "../utils/favoritosStorage";

/**
 * Página que demuestra el CRUD sobre Local Storage: lee, y permite
 * eliminar ("quitar de favoritos") elementos guardados en el navegador.
 * No depende de la API — funciona incluso sin conexión.
 */
export default function Favoritos() {

  //Aplica la técnica de inicialización perezosa (Lazy Initial State). 
  //Esto garantiza que la lectura al almacenamiento local 
  //solo se ejecute durante el primer renderizado del componente
  const [favoritos, setFavoritos] = useState(() => leerFavoritos());

  //Elimina el id deseado del almacenamiento 
  //y actualiza inmediatamente el estado local para borrar la tarjeta 
  //de la pantalla
  function handleQuitar(id) {
    const actualizados = quitarFavorito(id);
    setFavoritos(actualizados);
  }

  return (
    <section>
      <div className="page-header">
        <h1>Tus favoritos</h1>
        <p>
          Guardados en este navegador (Local Storage), no en el servidor. Si limpias los datos del
          sitio, se perderán.
        </p>
      </div>

      {/**Evalúa si la lista está vacía (favoritos.length === 0) 
       * para mostrar un aviso explicativo */}
      {favoritos.length === 0 ? (
        <p className="alerta-vacio">
          Aún no marcaste ninguna mascota como favorita. Ve a{" "}
          <Link to="/" style={{ color: "var(--accent)" }}>
            la lista principal
          </Link>{" "}
          y toca la estrella de alguna ficha.
        </p>
      ) : (

        /**Mapea el arreglo de favoritos guardado localmente 
         * dibujando tarjetas con accesos directos para ver la ficha completa 
         * en el servidor o quitar el elemento inmediatamente de la memoria 
         * del navegador */
        <div className="card-grid">
          {favoritos.map((f) => (
            <div key={f.id} className="kennel-card" style={{ position: "relative" }}>
              {f.imagen ? (
                <img className="kennel-photo" src={f.imagen} alt={f.nombre} />
              ) : (
                <div className="kennel-photo-placeholder">Sin fotografía</div>
              )}
              <h3 className="kennel-name">{f.nombre}</h3>
              <p className="kennel-meta">{f.tipo_animal || "tipo no especificado"}</p>
              <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                <Link to={`/mascotas/${f.id}`} className="btn btn-outline" style={{ flex: 1 }}>
                  Ver ficha
                </Link>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleQuitar(f.id)}
                >
                  Quitar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
