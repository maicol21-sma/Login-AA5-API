import authRoutes from "./routes/authRoutes.js";
import express from "express";
import cors from "cors";
import conectarDB from "./config/db.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Conexión a MongoDB
conectarDB();

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("API funcionando correctamente");
});

// Puerto
const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
