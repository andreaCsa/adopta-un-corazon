import express from "express";
import {
  createAnimal,
  getAnimals,
  getAnimalById,
  updateAnimal,
  deleteAnimal
} from "../controllers/animalController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Ver todos los animales → usuario autenticado
router.get("/", getAnimals);

// Ver uno → usuario autenticado
router.get("/:id", getAnimalById);

// Crear → solo admin
router.post("/", protect, adminOnly, createAnimal);

// Actualizar → solo admin
router.put("/:id", protect, adminOnly, updateAnimal);

// Eliminar → solo admin
router.delete("/:id", protect, adminOnly, deleteAnimal);

export default router;