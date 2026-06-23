import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buildApiUrl } from "../config/api";

export default function EditarAnimal() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [edad, setEdad] = useState("");

  useEffect(() => {
    const fetchAnimal = async () => {
      const response = await fetch(
        buildApiUrl(`/api/animales/${id}`),
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      setNombre(data.nombre);
      setEspecie(data.especie);
      setEdad(data.edad);
    };

    fetchAnimal();
  }, [id, token]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(buildApiUrl(`/api/animales/${id}`), {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nombre,
        especie,
        edad: Number(edad),
      }),
    });

    navigate("/animales");
  };

  return (
    <div>
      <h1>Editar Animal</h1>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          value={especie}
          onChange={(e) => setEspecie(e.target.value)}
          required
        />

        <input
          type="number"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          required
        />

        <button type="submit">Guardar Cambios</button>
      </form>
    </div>
  );
}
