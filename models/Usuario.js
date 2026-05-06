const mongoose = require("mongoose");

// 🔹 Definimos estructura del usuario
const UsuarioSchema = new mongoose.Schema({
  correo: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Usuario", UsuarioSchema);
