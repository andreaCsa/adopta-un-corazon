import Solicitud from "../models/Solicitud.js";

// Obtener todas las solicitudes (solo admin)
export const getSolicitudes = async (req, res) => {
  try {
    const solicitudes = await Solicitud.find()
      .populate("usuario", "name email")
      .populate("animal", "nombre especie");

    res.json(solicitudes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const createSolicitud = async (req, res) => {
    try {
      const nuevaSolicitud = await Solicitud.create({
        usuario: req.user.id,
        animal: req.body.animal,
      });
  
      res.status(201).json(nuevaSolicitud);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
   
  };
  export const updateSolicitudEstado = async (req, res) => {
    try {
      const { estado } = req.body;
  
      const solicitud = await Solicitud.findById(req.params.id);
  
      if (!solicitud) {
        return res.status(404).json({ message: "Solicitud no encontrada" });
      }
  
      solicitud.estado = estado;
      await solicitud.save();
  
      res.json({ message: "Estado actualizado correctamente" });
    } catch (error) {
      res.status(500).json({ message: "Error actualizando estado" });
    }
  };