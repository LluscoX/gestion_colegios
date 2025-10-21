import React, { useEffect, useState } from 'react';
import { Await, Link } from 'react-router-dom';
import { Calendar, Users, FileText, BarChart3, Award, Bell } from 'lucide-react';
import './HomePage.css';
import axios from 'axios';

const URI = 'http://localhost:8000/eventos'
const URIstudent = 'http://localhost:8000/estudiantes'

const HomePage = () => {

  const [estadoEvento, setEstadoEvento] = useState([]);
  const [eventosActivos, setEventosActivos] = useState();
  const [eventos, setEventos] = useState([]);

  const [estudiantes, setEstudiantes] = useState([]);
  const [cantEstudiantes, setCantEstudiantes] = useState([]);

  const getEstudiantes = async () => {
    try {
      const response = await axios.get(URIstudent);

      if (!response) {
        throw new Error('Fallo la cargar datos de los estudiantes');
      }

      const resEstudiantes = response.data;
      const cantidad = resEstudiantes.length;
      setCantEstudiantes(cantidad)
    } catch (error) {
      console.error("Error al obtener Estudiantes");
    } 
  };

  const fetchEventos = async () => {
    try {
      const response = await axios.get(URI);

      if (!response) {
        throw new Error('Fallo la cargar datos de los eventos');
      }
      const listaEventos = await response.data;

      // solo trae un dato de todos los datos
      const soloEstados = listaEventos.map(evento => evento.estado);
      setEstadoEvento(soloEstados);
      // codigo para filtrar 
      const numAprobados = soloEstados.filter(estado => estado == "APROBADO").length;
      setEventosActivos(numAprobados)
      setEventos(response.data)
    } catch (error) {
      console.error("Error al obtener eventos");
    } finally {
    }
  };

  useEffect(() => {
    getEstudiantes();
    fetchEventos();
  }, []);





  const stats = [
    { icon: Calendar, label: 'Eventos Activos', value: eventosActivos, color: '#667eea' },
    { icon: Users, label: 'Estudiantes', value: cantEstudiantes, color: '#4caf50' },
    { icon: FileText, label: 'Reportes', value: '28', color: '#ff9800' },
    { icon: Award, label: 'Certificados', value: '156', color: '#f44336' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Festival de Ciencias', date: '15 Mar 2025', time: '09:00', participants: 125 },
    { id: 2, title: 'Torneo de Fútbol', date: '22 Mar 2025', time: '14:00', participants: 80 },
    { id: 3, title: 'Obra de Teatro', date: '28 Mar 2025', time: '19:00', participants: 200 },
  ];

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="hero-title">Sistema de Gestión de Eventos Escolares</h1>
        <p className="hero-subtitle">
          Organiza, planifica y ejecuta eventos educativos de manera eficiente
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
              <div className="stat-icon" style={{ background: stat.color }}>
                <Icon size={24} color="white" />
              </div>
              <div className="stat-info">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="content-grid">
        <div className="upcoming-events">
          <div className="section-header">
            <h2>Próximos Eventos</h2>
            <Link to="/events" className="view-all-link">Ver todos →</Link>
          </div>
          <div className="events-list">
            {eventos.map(event => (
              <div key={event.id} className="event-preview">
                <div className="event-preview-header">
                  <h3>{event.titulo}</h3>
                  <span className="event-badge">{event.participantes} inscritos</span>
                </div>
                <div className="event-preview-details">
                  <span>📅 {event.fecha_inicio}</span>
                  <span>🕒 {event.hora_evento}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h2>Acciones Rápidas</h2>
          <div className="actions-list">
            <Link to="/events" className="action-button">
              <Calendar size={20} />
              <span>Crear Evento</span>
            </Link>
            <Link to="/estudiantes" className="action-button">
              <Users size={20} />
              <span>Registrar Estudiante</span>
            </Link>
            <Link to="/reports" className="action-button">
              <BarChart3 size={20} />
              <span>Ver Reportes</span>
            </Link>
            <Link to="/calendar" className="action-button">
              <Bell size={20} />
              <span>Recordatorios</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;