import express from 'express';
import { createEvento, deleteEvento, getAllEventos, getEvento, updateEvento } from '../controllers/EventosController.js';
import { createUser, deleteUser, getAllUsers, getUser, updateUser } from '../controllers/UsuariosConroller.js';
import { createEstudiante, deleteEstudiante, getallEstudiantes, getEstudiantes, updateEstudiante } from '../controllers/EstudiantesController.js';


export const Router_Eventos = express.Router()
Router_Eventos.get('/', getAllEventos)
Router_Eventos.get('/:id', getEvento)
Router_Eventos.post('/', createEvento)
Router_Eventos.put('/:id', updateEvento)
Router_Eventos.delete('/:id', deleteEvento)

export const Router_Usuarios = express.Router()
Router_Usuarios.get('/', getAllUsers )
Router_Usuarios.get('/:id', getUser)
Router_Usuarios.post('/', createUser)
Router_Usuarios.put('/:id', updateUser)
Router_Usuarios.delete('/:id', deleteUser)

export const Router_Estudiantes = express.Router()
Router_Estudiantes.get('/', getallEstudiantes )
Router_Estudiantes.get('/:id', getEstudiantes)
Router_Estudiantes.post('/', createEstudiante)
Router_Estudiantes.put('/:id', updateEstudiante)
Router_Estudiantes.delete('/:id', deleteEstudiante)
