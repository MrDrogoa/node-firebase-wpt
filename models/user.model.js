import db from "../database/connection.js";

// Crear usuario
const create = async ({ id, name, email, password }) => {
  await db.collection("users").doc(id).set({
    id,
    name,
    email,
    password,
  });
  return { id, name, email };
};

// Buscar usuario por correo
const findOneByEmail = async (email) => {
  const snapshot = await db
    .collection("users")
    .where("email", "==", email)
    .get();
  if (snapshot.empty) return null;
  // Devuelve el primer usuario encontrado
  return snapshot.docs[0].data();
};

const userModel = {
  create,
  findOneByEmail,
};

export default userModel;
