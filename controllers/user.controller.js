import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import userModel from "../models/user.model.js";

/**
 * Controlador para el registro de nuevos usuarios
 * @param {Request} req - Objeto de solicitud de Express
 * @param {Response} res - Objeto de respuesta de Express
 * Proceso:
 * 1. Valida datos de entrada
 * 2. Verifica si el usuario ya existe
 * 3. Hashea la contraseña
 * 4. Crea el usuario
 * 5. Genera un token JWT
 */
const register = async (req, res) => {
  try {
    console.log(req.body);
    const { name, email, password } = req.body;

    // Validar que no falte ningún dato
    if (!name || !email || !password) {
      return res.status(400).json({ ok: false, message: "Faltan datos" });
    }

    // Verificar si el correo ya está registrado
    const usuarioExistente = await userModel.findOneByEmail(email);
    if (usuarioExistente) {
      return res
        .status(409)
        .json({ ok: false, message: "El correo ya está registrado" });
    }

    // Generar un ID único para el usuario
    const id = Date.now().toString();

    // hashear contraseña
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Guardar el usuario en Firestore
    const newUser = await userModel.create({
      id,
      name,
      email,
      password: hashedPassword,
    });

    // vamos a crear el jwt
    const token = jsonwebtoken.sign(
      { email: newUser.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    return res.status(201).json({ ok: true, token: token });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ ok: false, message: "Error del servidor" });
  }
};

/**
 * Controlador para la autenticación de usuarios
 * @param {Request} req - Objeto de solicitud de Express
 * @param {Response} res - Objeto de respuesta de Express
 * Proceso:
 * 1. Valida credenciales
 * 2. Verifica existencia del usuario
 * 3. Compara contraseñas
 * 4. Genera token JWT
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validar que no falte ningún dato
    if (!email || !password) {
      return res.status(400).json({ ok: false, message: "Faltan datos" });
    }

    const username = await userModel.findOneByEmail(email);

    if (!username) {
      return res
        .status(404)
        .json({ ok: false, message: "Usuario no encontrado" });
    }

    const existe = await bcrypt.compare(password, username.password);

    if (!existe) {
      return res
        .status(401)
        .json({ ok: false, message: "Contraseña incorrecta" });
    }

    // vamos a crear el jwt
    const token = jsonwebtoken.sign(
      { email: username.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    return res.json({ ok: true, token: token });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ ok: false, message: "Error del servidor" });
  }
};

/**
 * Controlador para obtener el perfil del usuario
 * @param {Request} req - Objeto de solicitud de Express
 * @param {Response} res - Objeto de respuesta de Express
 * Proceso:
 * 1. Obtiene información del usuario autenticado
 * 2. Devuelve datos del perfil
 */
const profile = async (req, res) => {
  try {
    const username = await userModel.findOneByEmail(req.user.email);
    if (!username) {
      return res
        .status(404)
        .json({ ok: false, message: "Usuario no encontrado" });
    }
    return res.json({ ok: true, user: username });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ ok: false, message: "Error del servidor" });
  }
};

const userController = {
  register,
  login,
  profile,
};

export default userController;
