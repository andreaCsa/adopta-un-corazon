import fs from "fs";
import csv from "csv-parser";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import Animal from "../models/Animal.js";

dotenv.config();
connectDB();

const animals = [];

fs.createReadStream("src/seed/animals.csv")
  .pipe(csv({ separator: ";" }))
  .on("data", (row) => {
    const cleanRow = {
      nombre: row.nombre,
      especie: row.especie,
      raza: row.raza,
      edad: Number(row.edad),
      descripcion: row.descripcion,
      imagen: row.imagen,
      disponible: row.disponible === "true",
    };

    animals.push(cleanRow);
  })
  .on("end", async () => {
    try {
      await Animal.deleteMany();
      await Animal.insertMany(animals);
      console.log("Animales importados correctamente");
      process.exit();
    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  });