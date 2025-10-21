import db from "../database/db.js";

import { DataTypes } from "sequelize";
import UsuariosModel from "./UsuariosModel.js";

const EventosModel = db.define('eventos', {
    id_evento: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: { type: DataTypes.STRING },
    descripcion: { type: DataTypes.TEXT },
    tipo_evento: { type: DataTypes.STRING },
    fecha_inicio: { type: DataTypes.DATE },
    fecha_fin: { type: DataTypes.DATE },
    lugar: { type: DataTypes.STRING },
    presupuesto: { type: DataTypes.DECIMAL(10, 2) },
    estado: { type: DataTypes.INTEGER },
    hora_evento: { type: DataTypes.TIME },
    participantes: { type: DataTypes.INTEGER },
    id_creador: { type: DataTypes.INTEGER },
    id_aprobador: { type: DataTypes.INTEGER },
})

EventosModel.belongsTo(UsuariosModel, { foreignKey: "id_creador", as: "creador" });
EventosModel.belongsTo(UsuariosModel, { foreignKey: "id_aprobador", as: "aprobador" });

export default EventosModel;