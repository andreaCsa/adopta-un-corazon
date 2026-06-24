import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Animales from "./pages/Animales";
import CrearAnimal from "./pages/CrearAnimal";
import EditarAnimal from "./pages/EditarAnimal";
import Solicitudes from "./pages/Solicitudes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/animales" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/animales" element={<Animales />} />
      <Route path="/crear-animal" element={<CrearAnimal />} />
      <Route path="/editar-animal/:id" element={<EditarAnimal />} />
      <Route path="/solicitudes" element={<Solicitudes />} />
    </Routes>
  );
}

export default App;
