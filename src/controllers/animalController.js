import Animal from "../models/Animal.js";

export const createAnimal = async (req, res) => {
  try {
    const nuevoAnimal = await Animal.create(req.body);
    res.status(201).json(nuevoAnimal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAnimals = async (req, res) => {
  try {
    const animales = await Animal.find();
    res.json(animales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAnimalById = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ error: "Animal no encontrado" });
    }
    res.json(animal);
  } catch (error) {
    res.status(400).json({ error: "ID inválido" });
  }
};

export const updateAnimal = async (req, res) => {
  try {
    const animalActualizado = await Animal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!animalActualizado) {
      return res.status(404).json({ error: "Animal no encontrado" });
    }

    res.json(animalActualizado);
  } catch (error) {
    res.status(400).json({ error: "ID inválido" });
  }
};

export const deleteAnimal = async (req, res) => {
  try {
    const animalEliminado = await Animal.findByIdAndDelete(req.params.id);

    if (!animalEliminado) {
      return res.status(404).json({ error: "Animal no encontrado" });
    }

    res.json({ mensaje: "Animal eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ error: "ID inválido" });
  }
};
