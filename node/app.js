import express from "express";
import cors from 'cors';
import db from "./database/db.js";
import jwt from 'jsonwebtoken';
import { Router_Estudiantes, Router_Eventos, Router_Usuarios } from "./routes/routes.js";
import UsuariosModel from "./models/UsuariosModel.js";



const app = express()

app.use(cors());
app.use(express.json())

app.use('/eventos', Router_Eventos)
app.use('/usuarios', Router_Usuarios)
app.use('/estudiantes', Router_Estudiantes)


const startServer = async () => {
    try {
        await db.authenticate();


        console.log("Conexión exitosa a la BD");

        app.listen(8000, () => {
            console.log("Server Up running in http://localhost:8000/");
        });
    } catch (error) {
        console.error(`Error de conexión: ${error}`);
    }
};

startServer();

app.get('/', (req, res) => {
    res.send("hola mundo")
})


const SECRETKEY = 'cocacolaEspuma'; // clave secreta

// FUNCION APRA QUE SE VEAN LA IMAGENES
app.use('/public', express.static('public'));



app.post('/auth', async (req, res) => {

    const { correo, contrasena } = req.body;
    try {
        const usuario = await UsuariosModel.findOne({
            where: { correo, contrasena },
        });

        if (!usuario) {
            return res.json({ status: "failed" });
        }
        const { rol } = usuario;
        const { logo_path } = usuario;
        const { nombre } = usuario;
        const { apellido } = usuario;
        const token = jwt.sign({ username: req.body.user }, SECRETKEY, { expiresIn: '1m' });

        res.json({
            message: `Bienvenido ${nombre}`,
            nombre: nombre,
            apellido: apellido,
            rol: rol,
            logo_path : logo_path ,
            status: "success", token,
        });

    } catch (error) {
        return res.status(500).json({ message: "Error al Auntentificar" });
    }

});