import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { obtenerMascota, listarComentariosDeMascota, eliminarMascota } from "../api/mascotasApi";
import { parseApiError } from "../utils/errorHandler";
import { esFavorito, alternarFavorito } from "../utils/favoritosStorage";
import AlertaError from "../components/AlertaError";
import Cargando from "../components/Cargando";
import Bitacora from "../components/Bitacora";

/** Destructuring: Imagine que nos regalan una caja con muchas cosas adentro 
 * (un juguete, un lápiz y un dulce). 
 * En vez de sacar la caja entera y buscar adentro cada vez, 
 * destructuring es abrir la caja y sacar directamente el dulce que queremos.
 * En nuestro proyecto lo usamos en App.jsx para sacar solo Routes y Route de la caja de React Router, 
 * y en DetalleMascota.jsx para sacar directamente el id de la URL sin traer todo el objeto gigante. 
 * */


const ESTADO_LABEL = {
  disponible: "Disponible",
  adoptada: "Adoptada",
  en_tratamiento: "En tratamiento",
  reservada: "Reservada",
};


export default function DetalleMascota() {

  /**Extrae el parámetro id de la URL (useParams) 
   * y obtiene la función de redirección (useNavigate) */
  const { id } = useParams();
  const navigate = useNavigate();

  const [mascota, setMascota] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      setCargando(true);
      try {
        //(Promise.all): Ejecuta ambas consultas al servidor en paralelo 
        //(información de la mascota y sus comentarios) 
        //para mejorar la velocidad
        const [datosMascota, datosComentarios] = await Promise.all([
          obtenerMascota(id),
          listarComentariosDeMascota(id),
        ]);

        if (!activo) return;
        setMascota(datosMascota);
        // Si la API ya trae comentarios anidados, los preferimos;
        // si no, usamos los obtenidos del endpoint global filtrado.
        setComentarios(
          Array.isArray(datosMascota.comentarios) ? datosMascota.comentarios : datosComentarios
        );

        //Consulta al almacenamiento local si la mascota abierta 
        //forma parte de la lista de favoritos
        setFav(esFavorito(datosMascota.id));
        setError(null);
      } catch (err) {
        if (activo) setError(parseApiError(err));
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();

    return () => {
      activo = false;
    };
  }, [id]);

  async function handleEliminar() {

    //Solicita una confirmación nativa del navegador previa a la eliminación
    if (!window.confirm(`¿Eliminar a ${mascota.nombre} de forma permanente?`)) return;
    setEliminando(true);
    setError(null);
    try {

      //(eliminarMascota(id)): Pide la eliminación mediante una solicitud DELETE
      await eliminarMascota(id);

      //(navigate("/")): Tras eliminar con éxito, redirige automáticamente al listado general
      navigate("/");
    } catch (err) {
      setError(parseApiError(err));
      setEliminando(false);
    }
  }

  function handleToggleFav() {
    alternarFavorito(mascota);
    setFav(esFavorito(mascota.id));
  }

  if (cargando) return <Cargando texto="Cargando ficha…" />;
  if (error) return <AlertaError error={error} />;
  if (!mascota) return null;

  return (
    <section>
      <Link to="/" className="btn btn-outline" style={{ marginBottom: 20 }}>
        ← Volver al listado
      </Link>

      <div className="ficha">
        {mascota.imagen ? (
          <img className="ficha-photo" src={mascota.imagen} alt={mascota.nombre} />
        ) : (
          <div className="kennel-photo-placeholder" style={{ aspectRatio: "1/1" }}>
            Sin fotografía
          </div>
        )}

        <div>
          <div className="ficha-header">
            <h1>{mascota.nombre}</h1>
            <span className={`stamp stamp-${mascota.estado}`} style={{ position: "static" }}>
              {ESTADO_LABEL[mascota.estado] ?? mascota.estado}
            </span>
          </div>

          <p className="ficha-desc">{mascota.descripcion || "Sin descripción disponible."}</p>

          <div className="ficha-datos">
            <div>
              <span className="dato-label">Tipo</span>
              <span className="dato-valor">{mascota.tipo_animal}</span>
            </div>
            <div>
              <span className="dato-label">Raza</span>
              <span className="dato-valor">{mascota.raza || "—"}</span>
            </div>
            <div>
              <span className="dato-label">Edad</span>
              <span className="dato-valor">{mascota.edad ?? "—"} años</span>
            </div>
            <div>
              <span className="dato-label">Sexo</span>
              <span className="dato-valor">{mascota.sexo || "—"}</span>
            </div>
            <div>
              <span className="dato-label">Tamaño</span>
              <span className="dato-valor">{mascota.tamano || "—"}</span>
            </div>
          </div>

          <div className="ficha-acciones">
            <button type="button" className="btn btn-outline" onClick={handleToggleFav}>
              {fav ? "★ En favoritos" : "☆ Agregar a favoritos"}
            </button>
            <Link to={`/mascotas/${id}/editar`} className="btn btn-primary">
              Editar estado
            </Link>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleEliminar}
              disabled={eliminando}
            >
              {eliminando ? "Eliminando…" : "Eliminar mascota"}
            </button>
          </div>
        </div>
      </div>

      <Bitacora mascotaId={mascota.id} comentarios={comentarios} onComentariosChange={setComentarios} />
    </section>
  );
}
