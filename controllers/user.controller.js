import userModel from "../models/user.model.js";

const register = async (req, res) => {
  try {
    console.log(req.body);
    const { name, email, password } = req.body;

    // Validar que no falte ningún dato
    if (!name || !email || !password) {
      return res.status(400).json({ ok: false, message: "Faltan datos" });
    }

    // Verificar si el correo ya está registrado
    const usuarioExistente = await userModel.findOneByEmail(correo);
    if (usuarioExistente) {
      return res
        .status(400)
        .json({ ok: false, message: "El correo ya está registrado" });
    }

    // Generar un ID único para el usuario
    const id = Date.now().toString();

    // Guardar el usuario en Firestore
    await userModel.create({ id, name, email, password });

    return res.json({ ok: true, message: "Registro exitoso" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ ok: false, message: "Error del servidor" });
  }
};

const login = async (req, res) => {
  try {
  } catch (error) {
    console.log(error);
    return res.status(500).json({ ok: false, message: "Error del servidor" });
  }
};

const userController = {
  register,
  login,
};

export default userController;
