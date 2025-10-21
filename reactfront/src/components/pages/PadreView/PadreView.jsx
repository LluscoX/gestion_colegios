import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Users, Filter, ChevronLeft, ChevronRight, QrCode, Download, CheckCircle, User } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2'


const URI = 'http://localhost:8000/eventos'


export default function PadreView() {
  const [activeView, setActiveView] = useState('calendar');
  const [calendarView, setCalendarView] = useState('monthly');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterType, setFilterType] = useState('all');
  
  const [fecha, setFecha] = useState([]);
  const [hora, setHora] = useState([]);
  const [lugar, setLugar] = useState([]);
  const [participantes, setParticipantes] = useState(25);
  const [descripcion, setDescripcion] = useState(25);

    const [eventos, setEventos] = useState([]);

  // Datos de ejemplo
//   const eventos = [
//     {
//       id: 1,
//       titulo: 'Reunión de Padres - 1er Trimestre',
//       fecha: '2025-10-25',
//       hora: '18:00',
//       tipo: 'reunion',
//       lugar: 'Auditorio Principal',
//       descripcion: 'Reunión informativa sobre el rendimiento académico del primer trimestre. Se entregarán boletines y se discutirán estrategias de apoyo.',
//       cupos: 120,
//       inscritos: 85,
//       inscrito: true
//     },
//     {
//       id: 2,
//       titulo: 'Festival Deportivo Anual',
//       fecha: '2025-10-28',
//       hora: '09:00',
//       tipo: 'deportivo',
//       lugar: 'Campo Deportivo',
//       descripcion: 'Competencias deportivas inter-cursos. Los padres están invitados a participar en actividades recreativas.',
//       cupos: 200,
//       inscritos: 150,
//       inscrito: false
//     },
//     {
//       id: 3,
//       titulo: 'Obra de Teatro - "El Principito"',
//       fecha: '2025-11-05',
//       hora: '19:00',
//       tipo: 'cultural',
//       lugar: 'Teatro Escolar',
//       descripcion: 'Presentación teatral a cargo de los estudiantes de 5to grado. Una hermosa adaptación del clásico de Saint-Exupéry.',
//       cupos: 150,
//       inscritos: 140,
//       inscrito: true
//     },
//     {
//       id: 4,
//       titulo: 'Taller de Tecnología para Padres',
//       fecha: '2025-11-08',
//       hora: '17:00',
//       tipo: 'educativo',
//       lugar: 'Sala de Computación',
//       descripcion: 'Aprende a usar las plataformas digitales que utilizan tus hijos. Incluye tutorial de la app escolar.',
//       cupos: 30,
//       inscritos: 28,
//       inscrito: false
//     },
//     {
//       id: 5,
//       titulo: 'Feria de Ciencias 2025',
//       fecha: '2025-11-12',
//       hora: '14:00',
//       tipo: 'educativo',
//       lugar: 'Pabellón de Ciencias',
//       descripcion: 'Los estudiantes presentarán sus proyectos científicos. Se premiarán los mejores trabajos.',
//       cupos: 180,
//       inscritos: 95,
//       inscrito: false
//     }
//   ];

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

  const misInscripciones = eventos.filter(e => e.inscrito);

  const tiposEvento = {
    all: { label: 'Todos', color: 'bg-gray-500' },
    reunion: { label: 'Reuniones', color: 'bg-blue-500' },
    deportivo: { label: 'Deportivos', color: 'bg-green-500' },
    cultural: { label: 'Culturales', color: 'bg-purple-500' },
    educativo: { label: 'Educativos', color: 'bg-orange-500' }
  };

  const eventosFiltrados = filterType === 'all' 
    ? eventos 
    : eventos.filter(e => e.tipo === filterType);

  const handleInscribir = (eventoId) => {
    alert(`Inscripción confirmada para el evento ${eventoId}`);
  };

  const handleGenerarQR = (eventoId) => {
    setActiveView('qr');
    setSelectedEvent(eventos.find(e => e.id === eventoId));
  };

  return (
    <div className="parent-portal">
      {/* Header */}
      <header className="portal-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Portal de Padres</h1>
            <p>Sistema de Gestión de Eventos Escolares</p>
          </div>
          <div className="user-info">
            <User size={20} />
            <span>María González</span>
            <a href="/login"> Cerrar sesion</a>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="portal-nav">
        <button 
          className={activeView === 'calendar' ? 'active' : ''}
          onClick={() => setActiveView('calendar')}
        >
          <Calendar size={20} />
          Calendario
        </button>
        <button 
          className={activeView === 'inscripciones' ? 'active' : ''}
          onClick={() => setActiveView('inscripciones')}
        >
          <CheckCircle size={20} />
          Mis Inscripciones ({misInscripciones.length})
        </button>
      </nav>

      {/* Main Content */}
      <main className="portal-main">
        {/* Vista Calendario */}
        {activeView === 'calendar' && (
          <div className="calendar-view">
            <div className="calendar-header">
              <div className="view-controls">
                <button 
                  className={calendarView === 'monthly' ? 'active' : ''}
                  onClick={() => setCalendarView('monthly')}
                >
                  Mensual
                </button>
                <button 
                  className={calendarView === 'weekly' ? 'active' : ''}
                  onClick={() => setCalendarView('weekly')}
                >
                  Semanal
                </button>
              </div>

              <div className="filter-section">
                <Filter size={18} />
                <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                  {Object.entries(tiposEvento).map(([key, val]) => (
                    <option key={key} value={key}>{val.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="events-grid">
              {eventos.map(evento => (
                <div key={evento.id} className="event-card">
                  {/* <div className={`event-type-badge ${tiposEvento[evento.tipo].color}`}>
                    {tiposEvento[evento.tipo].label}
                  </div> */}
                  
                  <h3>{evento.titulo}</h3>
                  
                  <div className="event-info">
                    <div className="info-item">
                      <Calendar size={16} />
                      <span>{evento.fecha_inicio}</span>
                    </div>
                    <div className="info-item">
                      <Clock size={16} />
                      <span>{evento.createdAt}</span>
                    </div>
                    <div className="info-item">
                      <MapPin size={16} />
                      <span>{evento.lugar}</span>
                    </div>
                    <div className="info-item">
                      <Users size={16} />
                      <span>{evento.inscritos}/{evento.cupos} inscritos</span>
                    </div>
                  </div>

                  <p className="event-description">{evento.descripcion}</p>

                  <div className="event-actions">
                    {evento.inscrito ? (
                      <>
                        <button className="btn-primary" onClick={() => handleGenerarQR(evento.id)}>
                          <QrCode size={18} />
                          Ver Ticket
                        </button>
                        <span className="inscrito-badge">✓ Inscrito</span>
                      </>
                    ) : (
                      <button className="btn-primary" onClick={() => handleInscribir(evento.id)}>
                        Inscribirse
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vista Mis Inscripciones */}
        {activeView === 'inscripciones' && (
          <div className="inscripciones-view">
            <h2>Mis Inscripciones</h2>
            <p className="subtitle">Aquí puedes ver todos los eventos a los que te has registrado</p>

            <div className="inscripciones-list">
              {misInscripciones.map(evento => (
                <div key={evento.id} className="inscripcion-card">
                  <div className="inscripcion-header">
                    <div>
                      <h3>{evento.titulo}</h3>
                      <div className={`type-badge ${tiposEvento[evento.tipo].color}`}>
                        {tiposEvento[evento.tipo].label}
                      </div>
                    </div>
                    <div className="status-confirmed">
                      <CheckCircle size={24} />
                      <span>Confirmado</span>
                    </div>
                  </div>

                  <div className="inscripcion-details">
                    <div className="detail-item">
                      <Calendar size={18} />
                      <span>{new Date(evento.fecha).toLocaleDateString('es-ES', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long' 
                      })}</span>
                    </div>
                    <div className="detail-item">
                      <Clock size={18} />
                      <span>{evento.hora}</span>
                    </div>
                    <div className="detail-item">
                      <MapPin size={18} />
                      <span>{evento.lugar}</span>
                    </div>
                  </div>

                  <button className="btn-qr" onClick={() => handleGenerarQR(evento.id)}>
                    <QrCode size={18} />
                    Ver Ticket QR
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vista QR Ticket */}
        {activeView === 'qr' && selectedEvent && (
          <div className="qr-view">
            <button className="btn-back" onClick={() => setActiveView('inscripciones')}>
              <ChevronLeft size={20} />
              Volver
            </button>

            <div className="qr-card">
              <h2>Ticket de Acceso</h2>
              <p className="qr-subtitle">Presenta este código QR en el evento</p>

              <div className="qr-container">
                <div className="qr-code">
                  <div className="qr-placeholder">
                    <QrCode size={180} />
                  </div>
                </div>
              </div>

              <div className="qr-event-info">
                <h3>{selectedEvent.titulo}</h3>
                <div className="qr-details">
                  <div className="qr-detail">
                    <Calendar size={20} />
                    <span>{new Date(selectedEvent.fecha).toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}</span>
                  </div>
                  <div className="qr-detail">
                    <Clock size={20} />
                    <span>{selectedEvent.hora}</span>
                  </div>
                  <div className="qr-detail">
                    <MapPin size={20} />
                    <span>{selectedEvent.lugar}</span>
                  </div>
                </div>
              </div>

              <div className="qr-actions">
                <button className="btn-download">
                  <Download size={20} />
                  Descargar Ticket
                </button>
              </div>

              <div className="qr-footer">
                <p>Código de confirmación: <strong>#{selectedEvent.id}EVT2025</strong></p>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .parent-portal {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .portal-header {
          background: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 1.5rem 2rem;
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-left h1 {
          font-size: 1.75rem;
          color: #1a202c;
          margin-bottom: 0.25rem;
        }

        .header-left p {
          color: #718096;
          font-size: 0.9rem;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: #f7fafc;
          border-radius: 20px;
          color: #2d3748;
          font-weight: 500;
        }

        .portal-nav {
          background: white;
          padding: 1rem 2rem;
          display: flex;
          gap: 1rem;
          border-top: 1px solid #e2e8f0;
        }

        .portal-nav button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border: none;
          background: transparent;
          color: #718096;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.3s;
        }

        .portal-nav button.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .portal-nav button:hover:not(.active) {
          background: #f7fafc;
        }

        .portal-main {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 0 2rem;
        }

        .calendar-header {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .view-controls {
          display: flex;
          gap: 0.5rem;
        }

        .view-controls button {
          padding: 0.5rem 1rem;
          border: 2px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s;
        }

        .view-controls button.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }

        .filter-section {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .filter-section select {
          padding: 0.5rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          background: white;
        }

        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 1.5rem;
        }

        .event-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s, box-shadow 0.3s;
          position: relative;
        }

        .event-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .event-type-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          color: white;
          margin-bottom: 1rem;
        }

        .bg-gray-500 { background: #718096; }
        .bg-blue-500 { background: #4299e1; }
        .bg-green-500 { background: #48bb78; }
        .bg-purple-500 { background: #9f7aea; }
        .bg-orange-500 { background: #ed8936; }

        .event-card h3 {
          font-size: 1.25rem;
          color: #1a202c;
          margin-bottom: 1rem;
        }

        .event-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #4a5568;
          font-size: 0.9rem;
        }

        .event-description {
          color: #718096;
          font-size: 0.9rem;
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .event-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .btn-primary {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .inscrito-badge {
          color: #48bb78;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .inscripciones-view h2 {
          color: white;
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .subtitle {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 2rem;
        }

        .inscripciones-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .inscripcion-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .inscripcion-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1rem;
        }

        .inscripcion-header h3 {
          font-size: 1.25rem;
          color: #1a202c;
          margin-bottom: 0.5rem;
        }

        .type-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          color: white;
        }

        .status-confirmed {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #48bb78;
          font-weight: 600;
        }

        .inscripcion-details {
          display: flex;
          gap: 2rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #4a5568;
        }

        .btn-qr {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-qr:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .qr-view {
          max-width: 600px;
          margin: 0 auto;
        }

        .btn-back {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 2rem;
          transition: all 0.3s;
        }

        .btn-back:hover {
          background: #f7fafc;
        }

        .qr-card {
          background: white;
          border-radius: 24px;
          padding: 3rem 2rem;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .qr-card h2 {
          font-size: 2rem;
          color: #1a202c;
          margin-bottom: 0.5rem;
        }

        .qr-subtitle {
          color: #718096;
          margin-bottom: 2rem;
        }

        .qr-container {
          display: flex;
          justify-content: center;
          margin: 2rem 0;
        }

        .qr-code {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .qr-placeholder {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .qr-event-info {
          margin: 2rem 0;
          padding: 1.5rem;
          background: #f7fafc;
          border-radius: 12px;
        }

        .qr-event-info h3 {
          font-size: 1.5rem;
          color: #1a202c;
          margin-bottom: 1rem;
        }

        .qr-details {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          align-items: center;
        }

        .qr-detail {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #4a5568;
          font-size: 1rem;
        }

        .qr-actions {
          margin: 2rem 0;
        }

        .btn-download {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-download:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .qr-footer {
          padding-top: 1.5rem;
          border-top: 2px dashed #e2e8f0;
          color: #718096;
        }

        .qr-footer strong {
          color: #667eea;
        }

        @media (max-width: 768px) {
          .portal-header {
            padding: 1rem;
          }

          .header-content {
            flex-direction: column;
            gap: 1rem;
          }

          .portal-nav {
            padding: 1rem;
            overflow-x: auto;
          }

          .portal-main {
            padding: 0 1rem;
          }

          .events-grid {
            grid-template-columns: 1fr;
          }

          .calendar-header {
            flex-direction: column;
            gap: 1rem;
          }

          .inscripcion-header {
            flex-direction: column;
            gap: 1rem;
          }

          .inscripcion-details {
            flex-direction: column;
            gap: 0.75rem;
          }

          .qr-card {
            padding: 2rem 1rem;
          }
        }
      `}</style>
    </div>
  );
}