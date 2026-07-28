import axiosClient from "./axiosClient";

/* ----------------------------- Mascotas ------------------------------ */

/** GET /api/mascotas/ — lista todas las mascotas (paginada por DRF). */
export async function listarMascotas() {
  const { data } = await axiosClient.get("mascotas/");
  // DRF pagination expone { count, next, previous, results }.
  // Soportamos también el caso de que la API devuelva un array plano.
  return Array.isArray(data) ? data : data.results ?? [];
}

/** GET /api/mascotas/{id}/ — detalle de una mascota. */
export async function obtenerMascota(id) {
  const { data } = await axiosClient.get(`mascotas/${id}/`);
  return data;
}

/**
 * POST /api/mascotas/ — crea una mascota nueva.
 * Se envía como FormData porque incluye la carga de una imagen.
 */
export async function crearMascota(formData) {
  const { data } = await axiosClient.post("mascotas/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

/**
 * PATCH /api/mascotas/{id}/ — actualiza parcialmente una mascota
 * (por ejemplo, solo su estado, o algunos campos del formulario).
 * Se usa PATCH en vez de PUT porque solo enviamos los campos que
 * cambiaron, no el recurso completo.
 */
export async function actualizarMascota(id, formData) {
  const { data } = await axiosClient.patch(`mascotas/${id}/`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

/** DELETE /api/mascotas/{id}/ — elimina una mascota. */
export async function eliminarMascota(id) {
  await axiosClient.delete(`mascotas/${id}/`);
}

/* --------------------------- Comentarios ------------------------------ */

/**
 * GET /api/comentarios/ — la API expone los comentarios en un endpoint
 * global (no anidado bajo /mascotas/{id}/comentarios/), así que los
 * filtramos en el cliente por el id de la mascota.
 */
export async function listarComentariosDeMascota(mascotaId) {
  const { data } = await axiosClient.get("comentarios/");
  const comentarios = Array.isArray(data) ? data : data.results ?? [];
  return comentarios.filter((c) => String(c.mascota) === String(mascotaId));
}

/** POST /api/comentarios/ — agrega un comentario a una mascota. */
export async function crearComentario({ mascota, autor, contenido }) {
  const { data } = await axiosClient.post("comentarios/", {
    mascota,
    autor,
    contenido,
  });
  return data;
}

/** DELETE /api/comentarios/{id}/ — elimina un comentario. */
export async function eliminarComentario(id) {
  await axiosClient.delete(`comentarios/${id}/`);
}
