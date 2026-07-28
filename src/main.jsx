import { StrictMode } from 'react'
/**Importa la herramienta de React que ayuda a detectar problemas o malas prácticas en el código durante el desarrollo. */


import { createRoot } from 'react-dom/client'
/**Importa la función oficial de React 18 para renderizar (dibujar) la aplicación en el navegador */


import { BrowserRouter } from 'react-router-dom'
/**Importa el componente de enrutamiento que habilita la navegación entre páginas sin recargar el sitio */


import './index.css'
/**Carga los estilos CSS globales que le dan diseño a toda la página */


import App from './App.jsx'
/**Importa el componente principal App que contiene la estructura general */



createRoot(document.getElementById('root')).render(
/**Busca en el archivo HTML un elemento con la ID 'root' (el contenedor principal) para inicializar React dentro de él */
/**El Render Ordena dibujar la estructura de componentes dentro de ese contenedor */


<StrictMode>
{/**StricktMode envuelve la app para ejecutar chequeos adicionales en modo desarrollo */}

    <BrowserRouter>
    {/**Envuelve la app para proveer el contexto de navegación por URL a todos los componentes hijos */}

      <App />
      {/**Dibuja el componente raíz de la aplicación */}

    </BrowserRouter>
  </StrictMode>,
)

/**
 * Los componentes son como piezas de LEGO. 
 * Cada pieza hace algo pequeño: una pieza es el menú de arriba (TopBar), 
 * otra pieza es la tarjeta del perrito (MascotaCard), y otra es la alerta de error (AlertaError).
 * En vez de construir la casa entera de un solo bloque, juntamos todas estas piezas de LEGO para armar la página web completa
 */

