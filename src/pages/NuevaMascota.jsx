import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearMascota } from "../api/mascotasApi";
import { parseApiError } from "../utils/errorHandler";
import MascotaForm from "../components/MascotaForm";
import AlertaError from "../components/AlertaError";

export default function NuevaMascota() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  //(handleSubmit): Recibe el FormData enviado desde MascotaForm. 
  //Llama a la API con un método POST para registrar al animal 
  //y redirige con navigate a la ficha recién creada usando su ID
  async function handleSubmit(formData) {
    setEnviando(true);
    setError(null);
    try {
      const creada = await crearMascota(formData);
      navigate(`/mascotas/${creada.id}`);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setEnviando(false);
    }
  }


  //Renderiza el formulario unificado asignándole el parámetro modo="crear"
  return (
    <section>
      <div className="page-header">
        <h1>Registrar nueva mascota</h1>
        <p>Completa la ficha para publicarla en el refugio.</p>
      </div>
      <AlertaError error={error} />
      <MascotaForm modo="crear" onSubmit={handleSubmit} enviando={enviando} />
    </section>
  );
}
