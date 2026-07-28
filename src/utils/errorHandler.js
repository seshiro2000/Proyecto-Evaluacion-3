/**
 * Traduce un error de Axios en un objeto uniforme y seguro para mostrar
 * en la interfaz. Nunca se expone al usuario el objeto de error crudo:
 * eso podría filtrar detalles internos del servidor (stack traces,
 * nombres de tablas, rutas del backend, etc.) y es una mala práctica
 * de seguridad además de una mala experiencia de usuario.
 *
 * @param {import('axios').AxiosError} error
 * @returns {{ status: number|null, title: string, message: string, fields: Record<string,string[]>|null }}
 */
export function parseApiError(error) {
  //Función para interceptar y procesar errores provenientes de Axios
  //Error de red: la petición nunca llegó a obtener respuesta del servidor.
  
  
  if (!error?.response) {
    //Comprueba si el error carece de respuesta del servidor (ej. fallo de red o servidor caído)
    
    //Retorna un objeto estructurado genérico informando la falta de conexión
    return {
      status: null,
      title: "Sin conexión con el servidor",
      message:
        "No pudimos comunicarnos con la API de MascotasApp. Verifica tu conexión a internet e inténtalo nuevamente.",
      fields: null,
    };
  }


  //Extrae el código HTTP (status) y el cuerpo con la respuesta (data)
  const { status, data } = error.response;


  //Evalúa el código HTTP para retornar títulos y mensajes seguros
  switch (status) {

    /**Asocia errores de validación de formulario mediante normalizeFieldErrors */
    case 400:
      return {
        status,
        title: "Datos inválidos",
        message:
          "Revisa el formulario: algunos campos no cumplen con el formato esperado.",
        fields: normalizeFieldErrors(data),
      };

      /**Error de autenticación/autorización*/
    case 401:
      return {
        status,
        title: "No autorizado",
        message: "No tienes permisos para realizar esta acción.",
        fields: null,
      };

      /**Recurso o ruta no encontrada */
    case 404:
      return {
        status,
        title: "No encontrado",
        message: "El recurso solicitado no existe o ya fue eliminado.",
        fields: null,
      };

      /**Fallos internos del servidor */
    case 500:
    case 502:
    case 503:
      return {
        status,
        title: "Error del servidor",
        message:
          "Ocurrió un problema en el servidor de MascotasApp. Inténtalo más tarde.",
        fields: null,
      };

      /**Fallback para cualquier otro estado no previsto */
    default:
      return {
        status,
        title: "Ocurrió un error",
        message: "No fue posible completar la operación. Inténtalo nuevamente.",
        fields: normalizeFieldErrors(data),
      };
  }
}

/**
 * Django REST Framework normalmente devuelve errores de validación como
 * { campo: ["mensaje 1", "mensaje 2"] }. Esta función deja ese formato
 * listo para renderizar sin asumir su forma exacta (puede venir como
 * string, lista o objeto anidado).
 */

/**Función para estandarizar errores devueltos por servicios backend (como Django REST Framework) */
function normalizeFieldErrors(data) {

  /**Valida que existan datos y sean un objeto */
  if (!data || typeof data !== "object") return null;

  const fields = {};
  for (const [key, value] of Object.entries(data)) {
    /**Recorre cada campo fallido */
    
    /**Convierte el valor a un arreglo de strings uniforme, sin importar si venía como lista, string o JSON */
    if (Array.isArray(value)) {
      fields[key] = value.map(String);
    } else if (typeof value === "string") {
      fields[key] = [value];
    } else {
      fields[key] = [JSON.stringify(value)];
    }
  }
  /**Devuelve el objeto estructurado o null si no hay campos procesables */
  return Object.keys(fields).length ? fields : null;
}
