import { Router } from "express";
import userController from "../controllers/user.controller.js";
import { verifyToken } from "../middlewares/jwt.middleware.js";

/**
 * Inicialización del Router de Express para manejar las rutas de usuarios
 */
const router = Router();

/**
 * POST /register
 * Ruta pública para registrar nuevos usuarios
 * Procesa los datos del usuario y crea una nueva cuenta en la base de datos
 */
router.post("/register", userController.register);

/**
 * POST /login
 * Ruta pública para autenticar usuarios
 * Valida las credenciales y devuelve un token JWT si son correctas
 */
router.post("/login", userController.login);

/**
 * GET /profile
 * Ruta protegida - Requiere un token JWT válido
 * Devuelve la información del perfil del usuario autenticado
 */
router.get("/profile", verifyToken, userController.profile);

export default router;
