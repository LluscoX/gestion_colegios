import db from "../database/db.js";

import { DataTypes } from "sequelize";
import ProductoModel from "./ProductoModel.js";
import UsuariosModel from "./UsuariosModel.js";

const InscripcionesModel = db.define('inscripciones', {
    id_inscripcion: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_evento: { type: DataTypes.INTEGER },
    id_usuario: { type: DataTypes.INTEGER },
    fecha_registro: { type: DataTypes.DATE },
    asistencia: { type: DataTypes.STRING },
})

InscripcionesModel.belongsTo(UsuariosModel, { foreignKey: 'id_usuario', as: "usuario" });


export default InscripcionesModel;