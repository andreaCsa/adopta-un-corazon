import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        buildApiUrl("/api/users/login"),
        { email, password }
      );

      // 🔥 GUARDAR TOKEN Y USER
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/animales");
    } catch (error) {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div>
      <h1>Acceso</h1>
      <p className="frase-centro">
        Su lealtad es eterna. Que tu compromiso tambien lo sea
        Adopta un corazon de 4 patas
      </p>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Entrar</button>
      </form>

      <p className="auth-link-text">
        Si aun no tienes cuenta, <Link to="/register">registrate aqui</Link>.
      </p>
    </div>
  );
}

export default Login;
