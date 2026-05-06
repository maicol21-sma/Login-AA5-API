import express from "express";
import User from "../models/User.js";

const router = express.Router();


// 🔹 REGISTRO
router.post("/register", async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const existe = await User.findOne({ usuario });

    if (existe) {
      return res.status(400).json({
        mensaje: "El usuario ya existe",
      });
    }

    const nuevo = new User({ usuario, password });
    await nuevo.save();

    res.json({
      mensaje: "Usuario registrado correctamente",
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error en el servidor",
    });
  }
});


// 🔹 LOGIN
router.post("/login", async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const user = await User.findOne({ usuario, password });

    if (!user) {
      return res.status(400).json({
        mensaje: "Error en la autenticación",
      });
    }

    res.json({
      mensaje: "Autenticación satisfactoria",
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error en el servidor",
    });
  }
});
// 🔹 ELIMINAR USUARIO
router.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    res.json({
      mensaje: "Usuario eliminado correctamente",
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error en el servidor",
    });
  }
});

export default router;
