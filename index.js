import "dotenv/config";
import express from "express";
import userRouter from "./routes/user.route.js";

/**
 * Inicialización de la aplicación Express
 */
const app = express();

/**
 * Middlewares para el procesamiento de datos
 * Permite procesar JSON y datos de formularios en las peticiones
 */
app.use(express.json()); // <-- Esto es necesario para leer req.body
app.use(express.urlencoded({ extended: true })); // <-- Esto es necesario para leer req.body en formularios

/**
 * Configuración de rutas principales
 * Todas las rutas de usuarios comenzarán con /api/v1/users
 */
app.use("/api/v1/users", userRouter);

/**
 * Configuración del puerto del servidor
 * Utiliza el puerto definido en las variables de entorno o 3000 por defecto
 */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("servidor corriendo en el puerto " + PORT));
