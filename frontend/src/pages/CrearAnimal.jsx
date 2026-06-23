

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";

export default function CrearAnimal() {
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [edad, setEdad] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(buildApiUrl("/api/animales"), {
        method: "POST",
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

      if (!response.ok) {
        throw new Error("Error al crear animal");
      }

      navigate("/animales");
    } catch (error) {
      console.error(error);
      alert("Error al crear animal");
    }
  };

  return (
    <div>
      <h1>Crear Animal</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Especie"
          value={especie}
          onChange={(e) => setEspecie(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          required
        />

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}
