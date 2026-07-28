/**
 * Muestra un error ya normalizado por parseApiError. Nunca recibe ni
 * imprime el objeto de error crudo de Axios: siempre pasa por
 * utils/errorHandler para no exponer detalles internos del servidor.
 */
export default function AlertaError({ error }) {
  if (!error) return null;

  return (
    <div className="alerta alerta-error" role="alert">
      <span aria-hidden="true">⚠</span>
      <div>
        <strong>{error.title}</strong>
        <p style={{ margin: "4px 0 0" }}>{error.message}</p>
        {error.fields && (
          <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
            {Object.entries(error.fields).map(([campo, mensajes]) => (
              <li key={campo}>
                <strong>{campo}:</strong> {mensajes.join(" ")}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**Por que no mostrar el erroir que nos envia la api: Porque si la API falla, 
 * entrega un mensaje escrito en "idioma marciano o de robots" 
 * (como Error 500: Internal NullPointer SQL Exception). 
 * Un usuario normal se asustaría y no entendería nada.
 * Además, mostrar esos errores le dice a personas maliciosas 
 * cómo está hecha nuestra base de datos. Por eso usamos nuestro errorHandler: 
 * para traducir ese idioma de robot a un español amigable como 
 * "No pudimos conectar con el servidor, intenta más tarde". 
 * */
