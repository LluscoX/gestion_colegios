import db from "../database/db.js";

import { DataTypes } from "sequelize";

const EstudiantesModel = db.define('estudiantes', {
    id_estudiante: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: { type: DataTypes.STRING },
    apellido: { type: DataTypes.STRING },
    carnet: { type: DataTypes.STRING },
    curso: { type: DataTypes.STRING},
    correo: { type: DataTypes.STRING },
    contrasena: { type: DataTypes.STRING },
    telefono: { type: DataTypes.INTEGER },
})

export default EstudiantesModel;