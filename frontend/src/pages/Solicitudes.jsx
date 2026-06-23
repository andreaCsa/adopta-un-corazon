import { useEffect, useState } from "react";
import { buildApiUrl } from "../config/api";

export default function Solicitudes() {
  const [solicitudes, setSolicitudes] = useState([]);
  const token = localStorage.getItem("token");

  const fetchSolicitudes = async () => {
    try {
      const response = await fetch(
        buildApiUrl("/api/solicitudes"),
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      setSolicitudes(data);
    } catch (error) {
      console.error("Error cargando solicitudes:", error);
    }
  };

  const actualizarEstado = async (id, nuevoEstado) => {
    try {
      await fetch(
        buildApiUrl(`/api/solicitudes/${id}`),
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ estado: nuevoEstado }),
        }
      );

      fetchSolicitudes();
    } catch (error) {
      console.error("Error actualizando estado:", error);
    }
  };

  useEffect(() => {
    fetchSolicitudes();
  }, []);

  return (
    <div>
      <h1>Solicitudes de Adopción</h1>

      {solicitudes.map((solicitud) => (
        <div key={solicitud._id}>
          <p>
            <strong>Usuario:</strong> {solicitud.usuario?.name} (
            {solicitud.usuario?.email})
          </p>

          <p>
            <strong>Animal:</strong> {solicitud.animal?.nombre} (
            {solicitud.animal?.especie})
          </p>

          <p>
            <strong>Estado:</strong> {solicitud.estado}
          </p>

          {solicitud.estado === "pendiente" && (
            <>
              <button
                onClick={() =>
                  actualizarEstado(solicitud._id, "aprobada")
                }
              >
                Aprobar
              </button>

              <button
                onClick={() =>
                  actualizarEstado(solicitud._id, "rechazada")
                }
              >
                Rechazar
              </button>
            </>
          )}

          <hr />
        </div>
      ))}
    </div>
  );
}
