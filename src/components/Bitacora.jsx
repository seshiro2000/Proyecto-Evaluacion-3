import { useState } from "react";
import { crearComentario, eliminarComentario } from "../api/mascotasApi";
import { parseApiError } from "../utils/errorHandler";
import AlertaError from "./AlertaError";


//Convierte fechas enviadas en formato estándar ISO 
//desde el servidor a un formato chileno legible 
// (día, mes, hora y minuto)
function formatearFecha(iso) {
  try {
    return new Date(iso).toLocaleString("es-CL", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/**
 * Lista y gestión de comentarios ("bitácora") de una mascota.
 * Encapsula el POST/DELETE contra /api/comentarios/ y su manejo de errores.
 */

//Maneja los estados para los campos de nuevo comentario 
// (autor, contenido), estado del envío, errores 
// y el ID del comentario en proceso de borrado
export default function Bitacora({ mascotaId, comentarios, onComentariosChange }) {
  const [autor, setAutor] = useState("");
  const [contenido, setContenido] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const [eliminandoId, setEliminandoId] = useState(null);



  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);


    //Comprueba que ni el nombre ni el mensaje estén compuestos 
    // por espacios vacíos antes de enviar
    if (!autor.trim() || !contenido.trim()) {
      setError({
        title: "Faltan datos",
        message: "Escribe tu nombre y un comentario antes de enviarlo.",
        fields: null,
      });
      return;
    }

    setEnviando(true);
    try {
      //(crearComentario): Realiza la llamada POST a la API
      const nuevo = await crearComentario({
        mascota: mascotaId,
        autor: autor.trim(),
        contenido: contenido.trim(),
      });
      //(onComentariosChange): Actualiza el estado del componente padre 
      // agregando el comentario retornado al inicio de la lista local
      onComentariosChange([nuevo, ...comentarios]);
      setAutor("");
      setContenido("");
      //Limpia los datos de los inputs del formulario
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setEnviando(false);
    }
  }

    //(handleEliminar): Llama a la API con la petición DELETE 
    // para remover el comentario y, tras responder exitosamente, 
    // filtra la lista enviando los datos actualizados 
    // mediante onComentariosChange
    
  async function handleEliminar(id) {
    setError(null);
    setEliminandoId(id);
    try {
      await eliminarComentario(id);
      onComentariosChange(comentarios.filter((c) => c.id !== id));
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <div className="bitacora">
      <h2>Comentarios</h2>

      <AlertaError error={error} />

      {comentarios.length === 0 ? (
        <p style={{ color: "rgba(243,236,221,0.6)", fontStyle: "italic" }}>
          Todavía no hay comentarios para esta mascota.
        </p>
      ) : (
        comentarios.map((c) => (
          <div className="comentario" key={c.id}>
            <div>
              <p className="comentario-autor">{c.autor}</p>
              <p className="comentario-texto">{c.contenido}</p>
              <span className="comentario-fecha">{formatearFecha(c.fecha_creacion)}</span>
            </div>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleEliminar(c.id)}
              disabled={eliminandoId === c.id}
            >
              {eliminandoId === c.id ? "…" : "Eliminar"}
            </button>
          </div>
        ))
      )}

      <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
        <div className="fila-2">
          <div className="campo">
            <label htmlFor="autor">Tu nombre</label>
            <input
              id="autor"
              type="text"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              maxLength={60}
            />
          </div>
        </div>
        <div className="campo">
          <label htmlFor="contenido">Comentario</label>
          <textarea
            id="contenido"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            maxLength={500}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={enviando}>
          {enviando ? "Enviando…" : "Publicar comentario"}
        </button>
      </form>
    </div>
  );
}
