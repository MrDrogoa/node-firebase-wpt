# API REST con Express, Firebase y JWT

## 📋 Configuración Inicial

### Prerrequisitos
```bash
# Verificar versión de Node.js
node -v
```

### Inicialización del Proyecto
1. Crear package.json:
```bash
npm init -y
```

2. Configurar ES Modules en package.json:
```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon index.js",
    "start": "node index.js"
  }
}
```

### Instalación de Dependencias
```bash
# Dependencias principales
npm i express dotenv bcryptjs jsonwebtoken

# Dependencias de desarrollo
npm i -D nodemon
```

## 🏗️ Estructura del Proyecto
```
.
├── database/
│   ├── connection.js
│   └── firebase-credentials.json
├── controllers/
│   └── user.controller.js
├── models/
│   └── user.model.js
├── middlewares/
│   └── jwt.middleware.js
├── .env
└── index.js
```

## 🔥 Configuración de Firebase
1. Crear proyecto "jwt-practice"
2. Crear colección "usuarios"
3. Configurar campos: correo, nombre, contraseña
4. Generar clave privada en Configuración > Cuentas de servicio
5. Guardar archivo JSON en carpeta database/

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

export default admin.firestore();
```

## 🔐 Autenticación y Seguridad

### Validación de Datos
- Verificación de campos requeridos (name, email, password)
- Validación de usuario existente por em  ail
- Manejo de errores y respuestas HTTP apropiadas

### Hash de Contraseñas con bcrypt
```javascript
// Generar salt aleatorio
const salt = await bcrypt.genSalt(10);
// Hashear contraseña
const hashedPassword = await bcrypt.hash(password, salt);
```

### JWT (JSON Web Tokens)
1. **Generación de Token**
```javascript
const token = jsonwebtoken.sign(
  { email: user.email },    // Payload (datos públicos)
  process.env.JWT_SECRET,   // Clave secreta
  { expiresIn: "1h" }      // Configuración
);
```

2. **Middleware de Autenticación**
```javascript
const verifyToken = (req, res, next) => {
  let token = req.headers.authorization;
  
  // Verificar existencia del token
  if (!token) {
    return res.status(401).json({ 
      ok: false, 
      message: "No se proporcionó token" 
    });
  }

  // Limpiar token (eliminar "Bearer")
  token = token.split(" ")[1];

  try {
    // Verificar validez del token
    const { email } = jsonWebToken.verify(token, process.env.JWT_SECRET);
    req.user = { email };
    next();
  } catch (error) {
    return res.status(400).json({ 
      ok: false, 
      message: "Token inválido" 
    });
  }
};
```

## 🔒 Variables de Entorno
Crear archivo `.env`:
```env
PORT=3000
JWT_SECRET=tu_clave_secreta
APPLICATION_CREDENTIALS=./database/firebase-credentials.json
```

## 🚀 Endpoints

### Registro de Usuario (POST /api/v1/users/register)
- Valida datos requeridos
- Verifica email único
- Hashea contraseña
- Genera JWT
- Guarda en Firebase

### Login (POST /api/v1/users/login)
- Valida credenciales
- Compara contraseña hasheada
- Genera JWT

### Perfil (GET /api/v1/users/profile)
- Ruta protegida
- Requiere token válido
- Verifica autenticación mediante middleware

## 🛠️ Manejo de Errores
- Validación de datos faltantes (400)
- Usuario ya existe (409)
- Credenciales inválidas (401)
- Token inválido (400)
- Errores de servidor (500)

## 📝 Notas
- Los tokens JWT contienen información pública (no sensible)
- Las contraseñas se almacenan hasheadas
- Las rutas protegidas requieren token en header: `Authorization: Bearer <token>`
