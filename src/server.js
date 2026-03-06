import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import animalRoutes from "./routes/animalRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adoptionRoutes from "./routes/adoptionRoutes.js"; 
import solicitudRoutes from "./routes/solicitudRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.use("/api/animales", animalRoutes);
app.use("/api/users", userRoutes);
app.use("/api/adoptions", adoptionRoutes); 
app.use("/api/solicitudes", solicitudRoutes);

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});