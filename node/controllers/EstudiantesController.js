import EstudiantesModel from "../models/EstudiantesModel.js";
import UsuariosModel from "../models/UsuariosModel.js";


export const getallEstudiantes = async (req, res) => {
  try {
    const estudiantes = await EstudiantesModel.findAll();
    res.json(estudiantes);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener estudiantes", error });
  }
};

export const getEstudiantes = async (req, res) => {
  const { id } = req.params;
  try {
    const estudiante = await EstudiantesModel.findByPk(id);
    if (!estudiante) return res.status(404).json({ message: "estudiante no encontrado" });
    res.json(estudiante);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener estudiante", error });
  }
};

export const createEstudiante = async (req, res) => {
  try {
    const newEstudiante = await EstudiantesModel.create(req.body);
    res.status(201).json(newEstudiante);
  } catch (error) {
    res.status(500).json({ message: "Error al crear estudiante", error });
  }
};

export const updateEstudiante = async (req, res) => {
  const { id } = req.params;
  try {
    const estudiante = await EstudiantesModel.findByPk(id);
    if (!estudiante) return res.status(404).json({ message: "estudiante no encontrado" });
    await estudiante.update(req.body);
    res.json({message:"estudiante actualizado correctamente",user: estudiante});
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar estudiante", error });
  }
};

export const deleteEstudiante = async (req, res) => {
  const { id } = req.params;
  try {
    const estudiante = await EstudiantesModel.findByPk(id);
    if (!estudiante) return res.status(404).json({ message: "estudiante no encontrado" });
    await estudiante.destroy();
    res.json({ message: "estudiante eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar estudiante", error });
  }
};
