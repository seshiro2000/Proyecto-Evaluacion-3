export default function Cargando({ texto = "Cargando…" }) {
  return (
    <p className="cargando" role="status">
      {texto}
    </p>
  );
}


/**Componente simple para indicar estados de espera, 
 * aceptando un texto personalizable por defecto */