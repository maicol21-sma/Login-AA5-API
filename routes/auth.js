const express = require("express");
const router = express.Router();
const Usuario = require("../models/Usuario");


// 🔹 REGISTRO
router.post("/register", async (req, res) => {
  try {
    const { correo, password } = req.body;

    // Validar campos
    if (!correo || !password) {
      return res.status(400).json({ mensaje: "Campos obligatorios" });
    }

    // Verificar si ya existe
    const existe = await Usuario.findOne({ correo });
    if (existe) {
      return res.status(400).json({ mensaje: "Usuario ya existe" });
    }

    // Crear usuario
    const nuevoUsuario = new Usuario({ correo, password });
    await nuevoUsuario.save();

    res.json({ mensaje: "Usuario registrado correctamente" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error del servidor" });
  }
});


// 🔹 LOGIN
router.post("/login", async (req, res) => {
  try {
    const { correo, password } = req.body;

    const usuario = await Usuario.findOne({ correo });

    // Validación
    if (!usuario || usuario.password !== password) {
      return res.status(401).json({ mensaje: "Error en la autenticación" });
    }

    res.json({ mensaje: "Autenticación satisfactoria" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error del servidor" });
  }
});

module.exports = router;
