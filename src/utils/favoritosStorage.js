/**
 * CRUD de "Favoritos" sobre Local Storage.
 *
 * Guardamos únicamente los datos mínimos necesarios para mostrar la
 * lista de favoritos (id, nombre, tipo_animal, imagen) en vez de la
 * mascota completa: esto reduce la superficie de datos duplicados y
 * evita guardar información que ya vive (y puede cambiar) en el
 * servidor. Ese es también un principio básico de seguridad: el
 * cliente nunca debería ser la fuente de verdad de datos que el
 * backend controla.
 *
 * Toda lectura valida el contenido antes de usarlo (integridad de
 * datos): si el JSON está corrupto, tiene una forma inesperada, o fue
 * manipulado manualmente en el navegador, se descarta de forma segura
 * en lugar de romper la aplicación.
 */

const STORAGE_KEY = "mascotasapp:favoritos";
const MAX_FAVORITOS = 200; // límite defensivo para no saturar el storage


//Función validadora de esquemas. 
// Asegura que la estructura leída contenga al menos un id y un nombre válidos
function esFavoritoValido(item) {
  return (
    item &&
    typeof item === "object" &&
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.nombre === "string"
  );
}

/** Lee y valida la lista completa de favoritos. Nunca lanza excepciones. */
export function leerFavoritos() {
  let raw;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    // localStorage puede no estar disponible (modo privado, cuotas, etc.)
    return [];
  }

  if (!raw) return [];

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // JSON corrupto: se descarta en vez de propagar el error.
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  return parsed.filter(esFavoritoValido);
}

function guardarFavoritos(lista) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista.slice(0, MAX_FAVORITOS)));
  } catch {
    // Si falla el guardado (cuota excedida, storage bloqueado), la app
    // sigue funcionando; simplemente el favorito no persiste.
  }
}

export function esFavorito(id) {
  return leerFavoritos().some((f) => String(f.id) === String(id));
}

/** Crea (o actualiza) un favorito. */
export function agregarFavorito(mascota) {
  if (!esFavoritoValido(mascota)) return leerFavoritos();

  const actual = leerFavoritos().filter((f) => String(f.id) !== String(mascota.id));
  const nuevoItem = {
    id: mascota.id,
    nombre: mascota.nombre,
    tipo_animal: mascota.tipo_animal ?? "",
    imagen: mascota.imagen ?? null,
  };
  const actualizada = [nuevoItem, ...actual];
  guardarFavoritos(actualizada);
  return actualizada;
}

/** Elimina un favorito por id. */
export function quitarFavorito(id) {
  const actualizada = leerFavoritos().filter((f) => String(f.id) !== String(id));
  guardarFavoritos(actualizada);
  return actualizada;
}

/** Alterna el estado de favorito de una mascota. */
export function alternarFavorito(mascota) {
  return esFavorito(mascota.id) ? quitarFavorito(mascota.id) : agregarFavorito(mascota);
}
