import mongoose from "mongoose";

const animalSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  especie: {
    type: String,
    required: true,
  },
  edad: {
    type: Number,
    required: true,
  },
});

export default mongoose.model("Animal", animalSchema);