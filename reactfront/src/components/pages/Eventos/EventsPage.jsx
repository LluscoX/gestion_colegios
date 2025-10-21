import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import './EventsPage.css';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom';

const URI = 'http://localhost:8000/eventos/'


const EventsPage = () => {


  const navigate = useNavigate();

  const id_usuario_activo = localStorage.getItem("id_user");

  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [eventos, setEventos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editEvent, setEditEvent] = useState(null);
  const [showDetails, setShowDetails] = useState(null);


  const [titulo, setTitulo] = useState();
  const [descripcion, setDescripcion] = useState();
  const [tipo_evento, setTipo_evento] = useState();
  const [fecha_inicio, setFecha_inicio] = useState();
  const [fecha_fin, setFecha_fin] = useState();
  const [lugar, setLugar] = useState();
  const [presupuesto, setPresupuesto] = useState();
  const [estado, setEstado] = useState();
  const [participantes, setParticipantes] = useState();
  const [hora_evento, setHora_evento] = useState();
  const [id_creador, setId_creador] = useState();
  const [id_aprobador, setId_aprobador] = useState();



  const fetchEventos = async () => {
    try {
      const response = await axios.get(URI);

      if (!response) {
        throw new Error('Fallo la cargar datos de los eventos');
      }
      setEventos(response.data);

    } catch (error) {
      console.error("Error al obtener eventos");
    } finally {
    }
  };

  useEffect(() => {
    fetchEventos();
  }, []);


  const categories = [
    { id: 'Todos', icon: '📚', label: 'Todos los Eventos' },
    { id: 'CULTURAL', icon: '🎭', label: 'Culturales' },
    { id: 'DEPORTE', icon: '⚽', label: 'Deportivos' },
    { id: 'ACADEMICO', icon: '📖', label: 'Académicos' },
    { id: 'GRADUACION', icon: '👥', label: 'Graduacion' },
    { id: 'OTRO', icon: '🏪', label: 'Otro' },
  ];

  const getCategoryColor = (category) => {
    const colors = {
      FERIA: { bg: '#d4edda', text: '#155724' },
      GRADUACION: { bg: '#d4edda', text: '#155724' },
      DEPORTE: { bg: '#d1ecf1', text: '#0c5460' },
      CULTURAL: { bg: '#fff3cd', text: '#856404' },
      ACADEMICO: { bg: '#d4edda', text: '#155724' },
      OTRO: { bg: '#d4edda', text: '#155724' },
    };
    return colors[category] || { bg: '#e7f3ff', text: '#004085' };
  };

  const filteredEvents = selectedCategory === 'Todos'
    ? eventos
    : eventos.filter(e => e.tipo_evento === selectedCategory);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editEvent?.titulo) {

      const updatedUserDates = {
        // Asegúrate de incluir solo los campos que el usuario PUEDE o DEBE cambiar.
        // Si el backend lo requiere, incluye el ID.
        titulo: titulo,
        descripcion: descripcion,
        tipo_evento: tipo_evento,
        fecha_inicio: fecha_inicio,
        fecha_fin: fecha_fin,
        lugar: lugar,
        presupuesto: presupuesto,
        estado: estado,
        participantes: participantes,
        hora_evento: hora_evento,
      };

      try {
        const resEvento = await axios.put(`${URI}/${editEvent.id_evento}`, updatedUserDates, {
          headers: {
            'Content-Type': 'application/json',
          },
        });


        console.log(resEvento);
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Evento Actualizado correctamente",
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          navigate('/events')
          fetchEventos();
          setShowForm(false); // O el nombre de tu función para cerrar el modal

        });

      } catch (error) {
        console.error("error al actualizar:", error)
        Swal.fire("Error", "No se pudo actualizar el evento.", "error");
      }

    } else {

      console.log(fecha_inicio)
      const userDates = {
        titulo: titulo,
        descripcion: descripcion,
        tipo_evento: tipo_evento,
        fecha_inicio: fecha_inicio,
        // fecha_fin: fecha_fin,
        lugar: lugar,
        presupuesto: presupuesto,
        estado: "PROPUESTO",
        participantes: 0,
        hora_evento: hora_evento,
        id_creador: id_usuario_activo,
      };

      try {
        const resEvento = await axios.post(URI, userDates, {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log(resEvento);
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Evento Propuesto correctamente",
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          navigate('/events')
          setShowForm(false); // O el nombre de tu función para cerrar el modal

        });;

      } catch (error) {
        console.error("erro:", error)
      }
    }
  };
  const getStatusColors = (estado) => {
    switch (estado) {
      case 'APROBADO':
        return { bg: '#4CAF50', text: '#FFFFFF' }; // Verde para aprobado
      case 'PROPUESTO':
        return { bg: '#2196F3', text: '#FFFFFF' }; // Azul para propuesto
      case 'CANCELADO':
        return { bg: '#F44336', text: '#FFFFFF' }; // Rojo para cancelado
      case 'FINALIZADO':
        return { bg: '#607D8B', text: '#FFFFFF' }; // Gris/Azul oscuro
      default:
        return { bg: '#CCCCCC', text: '#333333' }; // Color por defecto
    }
  };

  return (
    <div className="events-page">
      <div className="page-header">
        <h1 className="page-title">Gestión de Eventos Escolares</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={20} /> Nuevo Evento
        </button>
      </div>

      <div className="events-dashboard">
        <aside className="categories-sidebar">
          <h4>Categorías de Eventos</h4>
          <ul className="categories-list">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className={`category-item ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="events-content">
          <div className="events-grid">
            {filteredEvents.map((event) => {
              const colors = getCategoryColor(event.tipo_evento);
              const colorsStatus = getStatusColors(event.estado);
              return (
                <div key={event.id_evento} className="event-card">

                  <div className="event-card-header">
                    <h3>{event.titulo}</h3>
                    <span className="event-category-badge" style={{ background: colors.bg, color: colors.text }}>
                      {event.tipo_evento}
                    </span>
                    <span
                      className="event-category-badge"
                      // 2. Aplicar los colores al estilo
                      style={{ background: colorsStatus.bg, color: colorsStatus.text }}
                    >
                      {event.estado}
                    </span>
                  </div>

                  <div className="event-details">
                    <div className="event-detail-item"><span>📅</span> <span>{event.fecha_inicio}</span></div>
                    <div className="event-detail-item"><span>🕒</span> <span>{event.hora_evento}</span></div>
                    <div className="event-detail-item"><span>📍</span> <span>{event.lugar}</span></div>
                    <div className="event-detail-item"><span>👥</span> <span>{event.participantes} participantes</span></div>
                  </div>
                  <div className="event-actions">
                    <button className="btn-icon btn-secondary" onClick={() => { setEditEvent(event); setShowForm(true); }}>
                      <Edit size={16} /> Editar
                    </button>
                    <button className="btn-icon btn-primary" onClick={() => setShowDetails(event)}>
                      <Eye size={16} /> Ver Detalles
                    </button>
                    <button disabled className="btn-icon btn-danger" onClick={() => handleDelete(event.id)}>
                      <Trash2 size={16} /> Inactivar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => { setShowForm(false); setEditEvent(null); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="modal-header">
              <h2>{editEvent ? 'Editar Evento' : 'Nuevo Evento'}</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => { setShowForm(false); setEditEvent(null); }}
              >
                ×
              </button>
            </div>

            {/* Body con formulario */}
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label htmlFor="title">Título del Evento</label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    defaultValue={editEvent?.titulo || ''}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Nombre del evento"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="descripcion">Descripcion del Evento</label>
                  <input
                    id="descripcion"
                    name="descripcion"
                    type="text"
                    defaultValue={editEvent?.descripcion || ''}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Descripcion del evento"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Categoría</label>
                  <select
                    id="category"
                    name="category"
                    defaultValue={editEvent?.tipo_evento || 'Cultural'}
                    onChange={(e) => setTipo_evento(e.target.value)}
                    required
                  >
                    {categories.filter(c => c.id !== 'Todos').map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Fecha</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      defaultValue={editEvent?.fecha_inicio || ''}
                      onChange={(e) => setFecha_inicio(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="time">Hora de inicio</label>
                    <input
                      id="time"
                      name="time"
                      type="time"
                      defaultValue={editEvent?.hora_evento || ''}
                      onChange={(e) => setHora_evento(e.target.value)}
                      placeholder="09:00 - 16:00"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="location">Ubicación</label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    defaultValue={editEvent?.lugar || ''}
                    onChange={(e) => setLugar(e.target.value)}
                    placeholder="Lugar del evento"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="Presupuesto">Presupuesto</label>
                  <input
                    id="Presupuesto"
                    name="Presupuesto"
                    type="text"
                    defaultValue={editEvent?.presupuesto || ''}
                    onChange={(e) => setPresupuesto(e.target.value)}
                    placeholder="Presupuesto para el evento"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="participants">Número de Participantes</label>
                  <input
                    id="participants"
                    name="participants"
                    type="number"
                    onChange={(e) => setParticipantessetTitulo(e.target.value)}
                    defaultValue={editEvent?.participantes || 0}
                    placeholder="0"
                    required
                  />
                </div>

                <div className="form-group">
                  {/* Etiqueta corregida para reflejar 'Estado del evento' */}
                  <label htmlFor="status">Estado del evento</label>

                  <select
                    id="status"
                    name="estado" 
                    onChange={(e) => setEstado(e.target.value)}
                    defaultValue={editEvent?.estado || ''}
                    required
                  >
                    <option value="" disabled>Selecciona un estado</option>

                    <option value="PROPUESTO">Propuesto</option>
                    <option value="APROBADO">Aprobado</option>
                    <option value="CANCELADO">Cancelado</option>
                    <option value="FINALIZADO">Finalizado</option>
                    
                  </select>
                </div>

              </div>

              {/* Actions */}
              <div className="modal-actions">
                <button
                  type="button"
                  className="modal-button modal-button-cancel"
                  onClick={() => { setShowForm(false); setEditEvent(null); }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="modal-button modal-button-primary"
                >
                  {editEvent ? 'Guardar Cambios' : 'Agregar Evento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDetails && (
        <div className="modal-overlay" onClick={() => setShowDetails(null)}>
          <div className="modal-content modal-details" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="modal-header">
              <h2>Detalles del Evento</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowDetails(null)}
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <div className="details-section">
                <h3 className="details-title">{showDetails.titulo}</h3>
                <span className={`details-badge details-badge-${showDetails.tipo_evento.toLowerCase()}`}>
                  {showDetails.tipo_evento}
                </span>
              </div>

              <div className="details-grid">
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <div className="detail-content">
                    <span className="detail-label">Descripcion</span>
                    <span className="detail-value">{showDetails.descripcion}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <div className="detail-content">
                    <span className="detail-label">Fecha</span>
                    <span className="detail-value">{showDetails.fecha_inicio}</span>
                  </div>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <div className="detail-content">
                    <span className="detail-label">Ubicación</span>
                    <span className="detail-value">{showDetails.lugar}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">🕒</span>
                  <div className="detail-content">
                    <span className="detail-label">Presupuesto</span>
                    <span className="detail-value">{showDetails.presupuesto}</span>
                  </div>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">🕒</span>
                  <div className="detail-content">
                    <span className="detail-label">Horario</span>
                    <span className="detail-value">{showDetails.hora_evento}</span>
                  </div>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">🕒</span>
                  <div className="detail-content">
                    <span className="detail-label">Estado</span>
                    <span className="detail-value">{showDetails.estado}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">👥</span>
                  <div className="detail-content">
                    <span className="detail-label">Participantes</span>
                    <span className="detail-value">{showDetails.participantes} personas</span>
                  </div>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">👥</span>
                  <div className="detail-content">
                    <span className="detail-label">Creador del evento</span>
                    <span className="detail-value">{showDetails.creador.nombre} como {showDetails.creador.rol}</span>
                  </div>
                </div>
                
              </div>
            </div>

            {/* Actions */}
            <div className="modal-actions">
              <button
                type="button"
                className="modal-button modal-button-primary"
                onClick={() => setShowDetails(null)}
                style={{ width: '100%' }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default EventsPage;
