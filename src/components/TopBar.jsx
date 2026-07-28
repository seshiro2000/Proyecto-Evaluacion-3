import { NavLink } from "react-router-dom";

/**Las props son como las instrucciones 
 * o los recados que un papá le da a su hijo.
 * Por ejemplo, el componente Cargando es un letrero. 
 * Si no le decimos nada, dice "Cargando…", 
 * pero si le enviamos una prop que dice texto="Buscando perritos…", el letrero cambia. 
 * Las props sirven para pasarle información de un componente "padre" a un componente "hijo". 
 */


/**Muestra el logo y marca de la app 
 * con un enlace a la raíz / */

 /**Menú de navegación principal. 
  * Utiliza la función integrada de NavLink 
  * que evalúa isActive para asignarle dinámicamente 
  * la clase CSS " active" cuando la ruta actual 
  * coincide con el botón */

export default function TopBar() {
  return (
    <header className="top-bar">
      <NavLink to="/" className="brand">
        <span className="brand-tag" aria-hidden="true">
          M
        </span>
        MascotasApp
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          Refugio
        </NavLink>
        <NavLink
          to="/favoritos"
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          Favoritos
        </NavLink>
        <NavLink
          to="/mascotas/nueva"
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          + Nueva ficha
        </NavLink>
      </nav>
    </header>
  );
}
