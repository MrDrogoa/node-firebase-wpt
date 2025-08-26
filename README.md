# API REST con Express y Firebase

Este proyecto es una API REST construida con Express.js y Firebase, implementando autenticación JWT.

## 🚀 Configuración del Proyecto

### Prerrequisitos
- Node.js (Verificar versión con `node -v`)
- npm (Node Package Manager)

### Inicialización
1. Crear el proyecto:
```bash
npm init -y
```

2. Configurar package.json:
```json
{
  "type": "module",  // Habilitar ES Modules
  "scripts": {
    "dev": "nodemon index.js",  // Desarrollo con hot-reload
    "start": "node index.js"    // Producción
  }
}
```

### 📦 Instalación de Dependencias
```bash
# Dependencias principales
npm i express pg dotenv

# Dependencias de desarrollo
npm i -D nodemon
```

## 📁 Estructura del Proyecto
```
.
├── database/
│   ├── connection.js
│   └── firebase-credentials.json
├── controllers/
│   ├── auth.js
│   └── user.controller.js
├── models/
│   └── user.model.js
├── middlewares/
├── .env
├── index.js
└── package.json
```

## 🔥 Configuración de Firebase
1. Crear proyecto "jwt-practice" en Firebase
2. Crear base de datos "usuarios" con campos:
   - correo
   - nombre
   - contraseña
3. Generar clave privada en Configuraciones > Cuentas de servicio
4. Guardar archivo JSON en carpeta `database/`

## 🔐 Variables de Entorno
Crear archivo `.env` para datos sensibles:
```env
APPLICATION_CREDENTIALS=./database/jwt-practice-e2a60-firebase-adminsdk-fbsvc-dfdaa4c3d5.json
```

## 💻 Código Base

### Index.js
```javascript
import "dotenv/config";
import express from "express";

const app = express();
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Hello World!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("servidor corriendo en el puerto " + PORT));
```

### Conexión a Firebase (connection.js)
```javascript
import admin from "firebase-admin";
import "dotenv/config";

const serviceAccount = JSON.parse(
  readFileSync(process.env.APPLICATION_CREDENTIALS, "utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
export default db;
```

## 📝 Notas Importantes
- Los controladores procesan solicitudes del frontend usando los modelos
- Usar async/await para operaciones asíncronas
- Parametrizar datos para prevenir inyecciones SQL
- Variables de entorno (.env) para datos sensibles
- Usar ES Modules (import/export) en todo el proyecto

## 🚀 Ejecución
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```
