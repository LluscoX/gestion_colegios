import UsuariosModel from "../models/UsuariosModel.js";


export const getAllUsers = async (req, res) => {
  try {
    const users = await UsuariosModel.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener users", error });
  }
};

export const getUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UsuariosModel.findByPk(id);
    if (!user) return res.status(404).json({ message: "User no encontrado" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener user", error });
  }
};

export const createUser = async (req, res) => {
  try {
    const newUser = await UsuariosModel.create(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: "Error al crear user", error });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UsuariosModel.findByPk(id);
    if (!user) return res.status(404).json({ message: "User no encontrado" });
    await user.update(req.body);
    res.json({message:"Usuario actualizado correctamente",user});
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar user", error });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UsuariosModel.findByPk(id);
    if (!user) return res.status(404).json({ message: "User no encontrado" });
    await user.destroy();
    res.json({ message: "User eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar user", error });
  }
};
