import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { obtenerMascota, actualizarMascota } from "../api/mascotasApi";
import { parseApiError } from "../utils/errorHandler";
import MascotaForm from "../components/MascotaForm";
import AlertaError from "../components/AlertaError";
import Cargando from "../components/Cargando";

export default function EditarMascota() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mascota, setMascota] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  //Obtiene previamente los datos guardados de la mascota desde la API 
  //para poder rellenar los inputs del formulario antes 
  //de permitir cambios
  useEffect(() => {
    let activo = true;
    obtenerMascota(id)
      .then((data) => activo && setMascota(data))
      .catch((err) => activo && setError(parseApiError(err)))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [id]);

  //Envía el paquete FormData actualizado mediante una solicitud PATCH 
  //a la API y redirige de vuelta a la ficha de la mascota
  async function handleSubmit(formData) {
    setEnviando(true);
    setError(null);
    try {
      await actualizarMascota(id, formData);
      navigate(`/mascotas/${id}`);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) return <Cargando texto="Cargando ficha para editar…" />;

  return (
    <section>
      <div className="page-header">
        <h1>Editar {mascota?.nombre ?? "mascota"}</h1>
        <p>Actualiza el estado u otros datos de la ficha. Los cambios se guardan con PATCH.</p>
      </div>
      <AlertaError error={error} />
      {mascota && (
        <MascotaForm modo="editar" inicial={mascota} onSubmit={handleSubmit} enviando={enviando} />
      )}
    </section>
  );
}

/**patch y put: Imagina que tienes un peluche de perro.
 * PUT es cambiar el peluche entero por uno totalmente nuevo, 
 * tirando el anterior a la basura.
 * PATCH es solo cambiarle el collar o ponerle una curita en la pata al peluche que ya tienes.
 * Usamos PATCH porque si la mascota solo cambió de estado 
 * (por ejemplo, pasó de "En tratamiento" a "Adoptada"), 
 * no necesitamos borrar y volver a escribir toda su ficha clínica, 
 * solo parcheamos ese dato específico. */