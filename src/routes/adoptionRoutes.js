import express from "express";
import {
  crearSolicitud,
  obtenerSolicitudes,
  actualizarEstadoSolicitud
} from "../controllers/adoptionController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, crearSolicitud);
router.get("/", protect, adminOnly, obtenerSolicitudes);
router.put("/:id", protect, adminOnly, actualizarEstadoSolicitud);

export default router;