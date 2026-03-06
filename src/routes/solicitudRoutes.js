import express from "express";
import { 
  getSolicitudes, 
  createSolicitud, 
  updateSolicitudEstado 
} from "../controllers/solicitudController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Ver todas las solicitudes → solo admin
router.get("/", protect, adminOnly, getSolicitudes);

// Crear solicitud → usuario autenticado
router.post("/", protect, createSolicitud);

// Actualizar estado → solo admin
router.patch("/:id", protect, adminOnly, updateSolicitudEstado);

export default router;