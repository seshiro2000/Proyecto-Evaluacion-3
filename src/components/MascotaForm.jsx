import { useState } from "react";


//Arreglos con opciones para los campos desplegables (select)
const ESTADOS = ["disponible", "en_tratamiento", "reservada", "adoptada"];
const TAMANOS = ["pequeño", "mediano", "grande"];
const SEXOS = ["macho", "hembra"];

/**
 * Formulario reutilizable para crear y editar mascotas.
 * Construye siempre un FormData (necesario para adjuntar la imagen con
 * multipart/form-data), y en modo edición solo agrega los campos que el
 * usuario efectivamente modificó, ya que el envío se hace con PATCH.
 */

/**Componente que recibe la información inicial 
 * (si es para editar), el modo (crear/editar), 
 * la función onSubmit y el booleano enviando */

export default function MascotaForm({ inicial, modo, onSubmit, enviando }) {
  
  /**Inicializa el estado local de los inputs 
   * con los datos de la mascota o con cadenas vacías 
   * por defecto */
  const [valores, setValores] = useState({
    nombre: inicial?.nombre ?? "",
    descripcion: inicial?.descripcion ?? "",
    tipo_animal: inicial?.tipo_animal ?? "",
    raza: inicial?.raza ?? "",
    edad: inicial?.edad ?? "",
    sexo: inicial?.sexo ?? "macho",
    tamano: inicial?.tamano ?? "mediano",
    estado: inicial?.estado ?? "disponible",
  });
  const [imagen, setImagen] = useState(null);

  //Estado reservado para almacenar el archivo binario de la foto
  const [erroresLocales, setErroresLocales] = useState({});


  //Actualiza dinámicamente cualquier campo del formulario según su nombre
  function handleChange(campo, valor) {
    setValores((prev) => ({ ...prev, [campo]: valor }));
  }


  /**Inspecciona las reglas del negocio en el cliente: 
   * exige que el nombre y tipo no estén vacíos 
   * y que la edad sea un número igual o superior a cero. 
   * Retorna true únicamente si no existen errores. */
  function validar() {
    const errores = {};
    if (!valores.nombre.trim()) errores.nombre = "El nombre es obligatorio.";
    if (!valores.tipo_animal.trim()) errores.tipo_animal = "Indica el tipo de animal.";
    if (valores.edad !== "" && Number(valores.edad) < 0) {
      errores.edad = "La edad no puede ser negativa.";
    }
    setErroresLocales(errores);
    return Object.keys(errores).length === 0;
  }

  /**FormData: Normalmente, la información de texto (como el nombre o la edad del perrito) 
   * se envía como una carta de texto normal. Pero una foto no es texto, es un archivo con millones de fotitos pequeñas (píxeles)
   * FormData es como una mochila especial donde podemos meter las cartas con el texto y, 
   * al mismo tiempo, guardar la foto real en un bolsillo para enviársela junta al servidor. 
   * Sin esa mochila, la foto se rompería y no llegaría bien.
   */

  function handleSubmit(e) {

    //Previene la recarga automática del navegador al procesar el formulario
    e.preventDefault();
    
    //Si la función validar() falla, cancela el flujo
    if (!validar()) return;


    //(new FormData()): Instancia un objeto nativo de navegador 
    // indispensable para enviar datos mixtos 
    // (campos de texto e imágenes adjuntas)
    const formData = new FormData();

    //Recorre y adjunta en el FormData solo aquellos campos que tengan valores válidos
    Object.entries(valores).forEach(([clave, valor]) => {
      if (valor !== "" && valor !== undefined && valor !== null) {
        formData.append(clave, valor);
      }
    });

    //Si se seleccionó una imagen, la añade al paquete bajo la clave "imagen"
    if (imagen) {
      formData.append("imagen", imagen);
    }

    //Pasa el objeto FormData empaquetado a la función onSubmit enviada por el componente padre
    onSubmit(formData);
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="campo">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          type="text"
          value={valores.nombre}
          onChange={(e) => handleChange("nombre", e.target.value)}
        />
        {erroresLocales.nombre && <p className="campo-error">{erroresLocales.nombre}</p>}
      </div>

      <div className="campo">
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          value={valores.descripcion}
          onChange={(e) => handleChange("descripcion", e.target.value)}
        />
      </div>

      <div className="fila-2">
        <div className="campo">
          <label htmlFor="tipo_animal">Tipo de animal</label>
          <input
            id="tipo_animal"
            type="text"
            placeholder="gato, perro, conejo…"
            value={valores.tipo_animal}
            onChange={(e) => handleChange("tipo_animal", e.target.value)}
          />
          {erroresLocales.tipo_animal && (
            <p className="campo-error">{erroresLocales.tipo_animal}</p>
          )}
        </div>
        <div className="campo">
          <label htmlFor="raza">Raza</label>
          <input
            id="raza"
            type="text"
            value={valores.raza}
            onChange={(e) => handleChange("raza", e.target.value)}
          />
        </div>
      </div>

      <div className="fila-2">
        <div className="campo">
          <label htmlFor="edad">Edad (años)</label>
          <input
            id="edad"
            type="number"
            min="0"
            value={valores.edad}
            onChange={(e) => handleChange("edad", e.target.value)}
          />
          {erroresLocales.edad && <p className="campo-error">{erroresLocales.edad}</p>}
        </div>
        <div className="campo">
          <label htmlFor="sexo">Sexo</label>
          <select id="sexo" value={valores.sexo} onChange={(e) => handleChange("sexo", e.target.value)}>
            {SEXOS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="fila-2">
        <div className="campo">
          <label htmlFor="tamano">Tamaño</label>
          <select
            id="tamano"
            value={valores.tamano}
            onChange={(e) => handleChange("tamano", e.target.value)}
          >
            {TAMANOS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="estado">Estado</label>
          <select
            id="estado"
            value={valores.estado}
            onChange={(e) => handleChange("estado", e.target.value)}
          >
            {ESTADOS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="campo">
        <label htmlFor="imagen">
          Fotografía {modo === "editar" && "(deja vacío para conservar la actual)"}
        </label>
        <input
          id="imagen"
          type="file"
          accept="image/*"
          onChange={(e) => setImagen(e.target.files?.[0] ?? null)}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={enviando}>
        {enviando ? "Guardando…" : modo === "editar" ? "Guardar cambios" : "Registrar mascota"}
      </button>
    </form>
  );
}
