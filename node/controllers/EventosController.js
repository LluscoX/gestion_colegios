
import EventosModel from "../models/EventosModel.js";
import UsuariosModel from "../models/UsuariosModel.js";

export const getAllEventos = async (req, res) => {
  try {
    const eventos = await EventosModel.findAll({
      include: [
        { 
          model: UsuariosModel, 
          as: "creador",
          attributes: ["id_usuario", "nombre", "apellido", "rol"]
        },
        { 
          model: UsuariosModel, 
          as: "aprobador",
          attributes: ["id_usuario", "nombre", "apellido", "rol"]
        }
      ]
    });
    res.json(eventos);
  } catch (error) {
    console.error("Error al obtener eventos:", error);
    res.status(500).json({ message: "Error al obtener eventos" });
  }
};

export const getEvento = async (req, res) => {
  const { id } = req.params;
  try {
    const evento = await EventosModel.findOne({
      where: { id_evento: id },
      include: [
        { 
          model: UsuariosModel, 
          as: "creador",
          attributes: ["id_usuario", "nombre", "apellido", "rol"]
        },
        { 
          model: UsuariosModel, 
          as: "aprobador",
          attributes: ["id_usuario", "nombre", "apellido", "rol"]
        }
      ]
    });

    if (!evento) return res.status(404).json({ message: "Evento no encontrado" });

    res.json(evento);
  } catch (error) {
    console.error("Error al obtener el evento:", error);
    res.status(500).json({ message: "Error al obtener el evento" });
  }
};


// CREATE Customer
export const createEvento = async (req, res) => {
  try {
    const newEvento = await EventosModel.create(req.body);
    res.status(201).json(newEvento);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear evento" });
  }
};


// UPDATE Customer
export const updateEvento = async (req, res) => {
  const { id } = req.params;
  try {
    const evento = await EventosModel.findByPk(id);
    
    if (!evento) {
      return res.status(404).json({ message: "evento no encontrado" });
    }

    await evento.update(req.body);

    res.json({message:"Evento actualizado correctamente", evento});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al actualizar evento" });
  }
};

// DELETE Customer
export const deleteEvento = async (req, res) => {
  const { id } = req.params;
  try {
    const Evento = await EventosModel.findByPk(id);
    if (!Evento) return res.status(404).json({ message: "Evento no encontrado" });

    await Evento.destroy();
    res.json({ message: "Evento eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar Evento" });
  }
};
