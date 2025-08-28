import db from "../database/connection.js";

/**
 * Crea un nuevo usuario en la base de datos de Firestore
 * @param {Object} param0 Objeto con los datos del usuario
 * @param {string} param0.id Identificador único del usuario
 * @param {string} param0.name Nombre completo del usuario
 * @param {string} param0.email Correo electrónico del usuario
 * @param {string} param0.password Contraseña hasheada del usuario
 * @returns {Object} Datos del usuario creado (sin incluir la contraseña)
 */
const create = async ({ id, name, email, password }) => {
  await db.collection("users").doc(id).set({
    id,
    name,
    email,
    password,
  });
  return { id, name, email };
};

/**
 * Busca un usuario por su correo electrónico en la base de datos
 * @param {string} email Correo electrónico a buscar
 * @returns {Object|null} Datos del usuario si existe, null si no se encuentra
 */
const findOneByEmail = async (email) => {
  const snapshot = await db
    .collection("users")
    .where("email", "==", email)
    .get();
  if (snapshot.empty) return null;

  // Devuelve el primer usuario encontrado con ese email
  return snapshot.docs[0].data();
};

/**
 * Objeto que contiene todas las operaciones disponibles para el modelo de usuario
 */
const userModel = {
  create,
  findOneByEmail,
};

export default userModel;
