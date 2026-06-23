import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";

export default function Animales() {
  const [animales, setAnimales] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAnimales = async () => {
      try {
        const response = await fetch(buildApiUrl("/api/animales"), {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          setAnimales([]);
          return;
        }

        const data = await response.json();
        setAnimales(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error cargando animales:", error);
        setAnimales([]);
      }
    };

    fetchAnimales();
  }, [token]);

  const handleDelete = async (id) => {
    try {
      await fetch(buildApiUrl(`/api/animales/${id}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAnimales(animales.filter((animal) => animal._id !== id));
    } catch (error) {
      console.error("Error eliminando animal:", error);
    }
  };

  const handleAdopt = async (animalId) => {
    try {
      const response = await fetch(
        buildApiUrl("/api/solicitudes"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ animal: animalId }), // 🔥 CAMBIO CORRECTO
        }
      );

      if (!response.ok) {
        console.error("Error en la solicitud");
        return;
      }

      alert("Solicitud enviada");
    } catch (error) {
      console.error("Error creando solicitud:", error);
    }
  };

  return (
    <div className="container">
      <h1>Lista de Animales</h1>

      <p className="subtitle">
        🖤🐾 Dales una segunda oportunidad, no te arrepentirás 🐾🖤
      </p>

      {user?.role === "admin" && (
        <>
          <button onClick={() => navigate("/crear-animal")}>
            Crear Animal
          </button>

          <button onClick={() => navigate("/solicitudes")}>
            Ver Solicitudes
          </button>
        </>
      )}

      {animales.length === 0 ? (
        <p>No hay animales disponibles</p>
      ) : (
        animales.map((animal) => (
          <div key={animal._id} className="card">
            <h3>{animal.nombre}</h3>
            <p>Especie: {animal.especie}</p>
            <p>Edad: {animal.edad}</p>

            {user?.role === "admin" && (
              <>
                <button
                  onClick={() =>
                    navigate(`/editar-animal/${animal._id}`)
                  }
                >
                  Editar
                </button>

                <button onClick={() => handleDelete(animal._id)}>
                  Eliminar
                </button>
              </>
            )}

            {user?.role !== "admin" && (
              <button onClick={() => handleAdopt(animal._id)}>
                Adoptar
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
