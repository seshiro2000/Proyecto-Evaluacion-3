import axios from "axios";

/**
 * Instancia central de Axios apuntando a la API REST de MascotasApp.
 * Toda la app consume la API a través de este cliente para mantener
 * una única fuente de configuración (URL base, headers, timeouts).
 */
const axiosClient = axios.create({
  baseURL: "https://mascotas.pythonanywhere.com/api/",
  timeout: 15000,
});

export default axiosClient;
