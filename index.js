import "dotenv/config";
import express from "express";
import userRouter from "./routes/user.route.js";

const app = express();

app.use(express.json()); // <-- Esto es necesario para leer req.body
app.use(express.urlencoded({ extended: true })); // <-- Esto es necesario para leer req.body en formularios

app.use("/api/v1/users", userRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("servidor corriendo en el puerto " + PORT));
