import db from "../database/db.js";

import { DataTypes } from "sequelize";

const UsuariosModel = db.define('usuarios', {
  id_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: { type: DataTypes.STRING },
  apellido: { type: DataTypes.STRING },
  correo: { type: DataTypes.STRING },
  contrasena: { type: DataTypes.STRING },
  rol: { type: DataTypes.STRING },
  estado: { type: DataTypes.STRING },
  logo_path: { type: DataTypes.STRING },

}, {
  tableName: 'usuarios',
  freezeTableName: true,
});


export default UsuariosModel;