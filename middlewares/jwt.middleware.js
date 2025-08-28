import jsonWebToken from "jsonwebtoken";

/**
 * Middleware para verificar la validez del token JWT
 * @param {Request} req - Objeto de solicitud de Express
 * @param {Response} res - Objeto de respuesta de Express
 * @param {Function} next - Función para continuar con el siguiente middleware
 */
export const verifyToken = (req, res, next) => {
  // Obtener el token del encabezado de autorización
  let token = req.headers.authorization;

  // Verificar si existe un token en la petición
  if (!token) {
    return res
      .status(401)
      .json({ ok: false, message: "No se proporcionó token" });
  }

  // Extraer el token del formato "Bearer <token>"
  token = token.split(" ")[1];

  try {
    // Verificar y decodificar el token
    const { email } = jsonWebToken.verify(token, process.env.JWT_SECRET);

    // Agregar la información del usuario al objeto request
    req.user = { email };

    // Continuar con la siguiente función middleware
    next();
  } catch (error) {
    // Devolver error si el token no es válido
    return res.status(400).json({ ok: false, message: "Token inválido" });
  }
};
