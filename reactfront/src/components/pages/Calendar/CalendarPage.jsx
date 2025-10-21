import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Bell, Mail, Smartphone } from 'lucide-react';
import axios from 'axios'; // Necesitas instalar axios: npm install axios
import './CalendarPage.css';

// ----------------------------------------------------
// 1. Lógica y Constantes
// ----------------------------------------------------

// URI de tu API (Asegúrate de que esta URL sea correcta)
const EVENTS_API_URI = 'http://localhost:8000/eventos/';

// Función auxiliar para obtener los días del mes actual y superponer los eventos
const getCalendarData = (date, allEvents) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // Día de la semana (0-6)
  const daysInMonth = new Date(year, month + 1, 0).getDate(); // Total de días en el mes

  const calendarDays = [];

  // Rellenar espacios en blanco del inicio (para que empiece el día correcto)
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push({ day: null, hasEvent: false });
  }

  // Iterar sobre todos los días del mes
  for (let day = 1; day <= daysInMonth; day++) {
    const currentDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    // Filtrar los eventos que caen en este día específico
    const eventsForDay = allEvents.filter(event =>
      // Cortar la fecha ISO 8601 a YYYY-MM-DD para la comparación
      event.fecha_inicio && event.fecha_inicio.substring(0, 10) === currentDateStr
    );

    calendarDays.push({
      day: day,
      hasEvent: eventsForDay.length > 0,
      // Concatenar los nombres de los eventos si hay más de uno
      eventName: eventsForDay.map(e => e.titulo).join(', '),
      events: eventsForDay // Puedes guardar el objeto completo si necesitas más detalles
    });
  }

  return calendarDays;
};

// ----------------------------------------------------
// 2. Componente Principal
// ----------------------------------------------------

const CalendarPage = () => {
  // Estado para la fecha que se está mostrando (inicializamos en el mes actual)
  const [currentDate, setCurrentDate] = useState(new Date());
  // Estado para los eventos traídos de la base de datos
  const [allEvents, setAllEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // Calcula el nombre del mes actual a mostrar en el header
  const currentMonthLabel = currentDate.toLocaleDateString('es-ES', {
    month: 'long',
    year: 'numeric'
  });

  // Cargar eventos de la API
  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        // Adaptar esta llamada a tu endpoint real
        const response = await axios.get(EVENTS_API_URI);
        setAllEvents(response.data);
      } catch (error) {
        console.error("Error al cargar eventos:", error);
        // Manejo de errores
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []); // Se ejecuta una sola vez al cargar el componente

  // Lógica para cambiar de mes
  const handleNavigation = (direction) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1);
    setCurrentDate(newDate);
  };

  // ----------------------------------------------------
  // 3. Generación Dinámica del Calendario
  // ----------------------------------------------------
  const calendarDays = getCalendarData(currentDate, allEvents);

  // ... (El arreglo 'reminders' se mantiene igual ya que no se usa en el calendario principal)
  const upcomingEvents = allEvents
    // Filtra solo los eventos futuros (a partir de hoy)
    .filter(event => new Date(event.fecha_inicio) >= new Date().setHours(0, 0, 0, 0))
    // Ordena por la fecha más cercana primero
    .sort((a, b) => new Date(a.fecha_inicio) - new Date(b.fecha_inicio))
    // Limita la lista (opcional, pero recomendado)
    .slice(0, 5);

  // Función para formatear la fecha a un formato legible
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };
  return (
    <div className="calendar-page">
      <h1 className="page-title">Agenda y Recordatorios</h1>

      <div className="calendar-container">
        <div className="calendar-header">
          {/* Usamos el nombre del mes calculado dinámicamente */}
          <h3>{currentMonthLabel}</h3>
          <div className="calendar-navigation">
            <button className="btn-nav" onClick={() => handleNavigation(-1)}>
              <ChevronLeft size={20} />
              Anterior
            </button>
            <button className="btn-nav" onClick={() => handleNavigation(1)}>
              Siguiente
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="calendar-grid">
          {daysOfWeek.map((day, index) => (
            <div key={index} className="calendar-day-header">
              {day}
            </div>
          ))}

          {isLoading ? (
            <div style={{ gridColumn: '1 / span 7', textAlign: 'center', padding: '20px' }}>Cargando eventos...</div>
          ) : (
            calendarDays.map((dayInfo, index) => (
              // Solo renderiza la celda si hay un número de día (evita nulls)
              <div
                key={index}
                className={`calendar-day ${dayInfo.day === null ? 'empty-day' : ''} ${dayInfo.hasEvent ? 'has-event' : ''}`}
              >
                <strong>{dayInfo.day}</strong>
                {dayInfo.hasEvent && (
                  <small className="event-name" title={dayInfo.eventName}>
                    {/* Muestra el primer nombre de evento o un resumen */}
                    {dayInfo.eventName.split(',')[0]}
                    {dayInfo.eventName.includes(',') && '...'}
                  </small>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="reminders-section">
        <h4 className="reminders-title">Próximos Eventos</h4>
        <div className="reminders-list">
          {upcomingEvents.length === 0 ? (
            <div className="no-reminders">No hay eventos próximos. 🎉</div>
          ) : (
            upcomingEvents.map((event) => {
              return (
                // Usamos el ID real del evento para la 'key'
                <div key={event.id} className="reminder-card">

                  {/* Icono simple para todos, o lo puedes eliminar */}
                  <div className="reminder-icon">
                    <Bell size={20} />
                  </div>

                  <div className="reminder-content">
                    {/* Título del evento real */}
                    <div className="reminder-event">{event.titulo}</div>

                    {/* Mostrar la fecha de inicio formateada */}
                    <div className="reminder-message">
                      Fecha: {formatDate(event.fecha_inicio)}
                    </div>
                  </div>

                  {/* Estado real del evento */}
                  <div className={`reminder-status ${event.estado?.toLowerCase()}`}>
                    {event.estado}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;