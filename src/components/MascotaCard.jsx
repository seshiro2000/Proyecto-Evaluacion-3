import { Link } from "react-router-dom";

/**Diccionario estático que traduce los códigos del servidor 
 * a etiquetas legibles */

const ESTADO_LABEL = {
  disponible: "Disponible",
  adoptada: "Adoptada",
  en_tratamiento: "En tratamiento",
  reservada: "Reservada",
};


/**Recibe las props mascota, el booleano esFav y la función callback onToggleFav */
export default function MascotaCard({ mascota, esFav, onToggleFav }) {
  
  /**Genera el nombre de la clase CSS para dar color al sello según su estado */
  const estadoClase = `stamp-${mascota.estado}`;



  return (
    <div className="kennel-card-wrapper" style={{ position: "relative" }}>
      
      {/**Toda la tarjeta funciona como un enlace reactivo a la vista de detalle de la mascota */}
      <Link to={`/mascotas/${mascota.id}`} className="kennel-card">
        
        {/**Muestra el sello de estado */}
        <span className={`stamp ${estadoClase}`}>
          {ESTADO_LABEL[mascota.estado] ?? mascota.estado}
        </span>

        {/**Evalúa si la mascota tiene imagen, si no, coloca un texto placeholder */}
        {mascota.imagen ? (
          <img className="kennel-photo" src={mascota.imagen} alt={mascota.nombre} />
        ) : (
          <div className="kennel-photo-placeholder">Sin fotografía</div>
        )}

        {/**Despliega el nombre y datos secundarios */}
        <h3 className="kennel-name">{mascota.nombre}</h3>
        <p className="kennel-meta">
          {mascota.tipo_animal} · {mascota.raza || "raza no especificada"} · {mascota.edad ?? "?"} años
        </p>
      </Link>

        {/**Dibuja el botón flotante de estrella. Si se pulsa, se ejecuta onToggleFav(mascota) sin interferir con la navegación del enlace principal */}
      {onToggleFav && (
        <button
          type="button"
          className="fav-toggle"
          aria-label={esFav ? "Quitar de favoritos" : "Agregar a favoritos"}
          onClick={() => onToggleFav(mascota)}
        >
          {esFav ? "★" : "☆"}
        </button>
      )}
    </div>
  );
}
