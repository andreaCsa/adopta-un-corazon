import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(buildApiUrl("/api/users/register"), {
        name,
        email,
        password,
      });

      if (response.data?.user) {
        alert("Usuario creado correctamente. Ya puedes iniciar sesion.");
      }

      navigate("/login");
    } catch (error) {
      const message =
        error.response?.data?.error || "Error al registrar usuario";
      alert(message);
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Registro</h1>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contrasena"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Registrarse</button>
      </form>

      <p className="auth-link-text">
        Si ya tienes cuenta, <Link to="/login">inicia sesion aqui</Link>.
      </p>
    </div>
  );
}
