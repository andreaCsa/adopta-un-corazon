import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";

const demoAnimales = [
  { _id: "demo-1", nombre: "Luna", especie: "Perro", edad: 3 },
  { _id: "demo-2", nombre: "Max", especie: "Perro", edad: 5 },
  { _id: "demo-3", nombre: "Nala", especie: "Gato", edad: 2 },
];

export default function Animales() {
  const [animales, setAnimales] = useState([]);
  const [demoMode, setDemoMode] = useState(false);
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
          setAnimales(demoAnimales);
          setDemoMode(true);
          return;
        }

        const data = await response.json();
        setAnimales(Array.isArray(data) ? data : []);
        setDemoMode(false);
      } catch (error) {
        console.error("Error cargando animales:", error);
        setAnimales(demoAnimales);
        setDemoMode(true);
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

      {demoMode && (
        <p className="subtitle">
          Modo demostracion activo: se muestra contenido de ejemplo para poder
          revisar la web sin iniciar sesion.
        </p>
      )}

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

            {user?.role && user.role !== "admin" && !demoMode && (
              <button onClick={() => handleAdopt(animal._id)}>
                Adoptar
              </button>
            )}
          </div>
        ))
      )}

      {!user && (
        <p className="auth-link-text">
          Si quieres probar el acceso, puedes entrar desde{" "}
          <a href="/login">iniciar sesion</a>.
        </p>
      )}
    </div>
  );
}
