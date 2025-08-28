import "dotenv/config";
import admin from "firebase-admin";
import { readFileSync } from "fs";

/**
 * Configuración de Firebase Admin
 * Lee las credenciales desde un archivo JSON especificado en variables de entorno
 */
const serviceAccount = JSON.parse(
  readFileSync(process.env.APPLICATION_CREDENTIALS, "utf8")
);

/**
 * Inicialización de la aplicación Firebase
 * Configura las credenciales para acceder a Firestore
 */
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

/**
 * Instancia de Firestore
 * Se utilizará para todas las operaciones de base de datos
 */
const db = admin.firestore();

export default db;
