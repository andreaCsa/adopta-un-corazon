import AdoptionRequest from "../models/AdoptionRequest.js";

export const crearSolicitud = async (req, res) => {
  try {
    const nuevaSolicitud = await AdoptionRequest.create({
      usuario: req.user._id,
      animal: req.body.animal
    });

    res.status(201).json(nuevaSolicitud);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerSolicitudes = async (req, res) => {
  try {
    const solicitudes = await AdoptionRequest.find()
      .populate("usuario", "nombre email")
      .populate("animal", "nombre especie");

    res.json(solicitudes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarEstadoSolicitud = async (req, res) => {
  try {
    const solicitud = await AdoptionRequest.findById(req.params.id);

    if (!solicitud) {
      return res.status(404).json({ error: "Solicitud no encontrada" });
    }

    solicitud.estado = req.body.estado;
    await solicitud.save();

    res.json(solicitud);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};