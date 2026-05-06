import mongoose from "mongoose";

const conectarDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/loginDB");
    console.log("MongoDB conectado");
  } catch (error) {
    console.log("Error de conexión", error);
    process.exit(1);
  }
};

export default conectarDB;