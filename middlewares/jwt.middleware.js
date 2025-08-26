import jsonWebToken from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res
      .status(401)
      .json({ ok: false, message: "No se proporcionó token" });
  }
  token = token.split(" ")[1];
  //   console.log({ token });
  try {
    const { email } = jsonWebToken.verify(token, process.env.JWT_SECRET);
    req.user = { email };
    next();
  } catch (error) {
    return res.status(400).json({ ok: false, message: "Token inválido" });
  }
};
