import React, { useEffect, useState } from 'react';
import { UserPlus, Check, Clock } from 'lucide-react';
import './EstudiantesPage.css';
import axios from 'axios';
import Swal from 'sweetalert2'

const URI = "http://localhost:8000/estudiantes/"

const EstudiantesPage = () => {

  const participants = [
    {
      id: 1,
      name: 'Ana María González',
      type: 'Alumno',
      details: '3° Secundaria',
      status: 'Confirmado',
      avatar: 'AM',
    },
    {
      id: 2,
      name: 'Dr. Juan López',
      type: 'Docente',
      details: 'Química',
      status: 'Confirmado',
      avatar: 'JL',
    },
    {
      id: 3,
      name: 'María Rodríguez',
      type: 'Padre de Familia',
      details: '',
      status: 'Pendiente',
      avatar: 'MR',
    },
  ];

  const [nombre, setNombre] = useState();
  const [apellido, setApellido] = useState();
  const [carnet, setCarnet] = useState();
  const [curso, setCurso] = useState();
  const [correo, setcorreo] = useState();
  const [contrasena, setcontrasena] = useState();
  const [telefono, setTelefono] = useState();
  
  const [estudiantes, setEstudiantes] = useState([]);

    const getEstudiantes = async () => {
    try {
      const response = await axios.get(URI);

      if (!response) {
          throw new Error('Fallo la cargar datos de los estudiantes');
      }      
      setEstudiantes(response.data);
      
    } catch (error) {
      console.error("Error al obtener eventos");
    } finally {
    }
  };
  
  useEffect(() => {
    getEstudiantes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userDates = {
      nombre: nombre,
      apellido: apellido,
      carnet: carnet,
      curso: curso,
      correo: correo,
      contrasena: contrasena,
      telefono: telefono,
      
    };

    try {
      const resEstu = await axios.post(URI, userDates, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log(resEstu);
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Cuenta de estudiante registrado correctamente",
        showConfirmButton: false,
        timer: 2000
      });
      getEstudiantes();
    } catch (error) {
      console.error("erro:", error)
    }
  };


  return (
    <div className="participants-page">
      <h1 className="page-title">Registro de cuentas de estudiantes</h1>

      <div className="participants-container">
        <div className="registration-form">
          <h3 className="form-title">Registrar estudiante </h3>
          <form onSubmit={handleSubmit}>
            
            {/* <div className="form-group">
              <label htmlFor="participantType">Tipo de Participante</label>
              <select
                id="participantType"
                name="participantType"
                className="form-control"
                value={formData.participantType}
                onChange={(e) => setNombre(e.target.value)}
                required
              >
                <option value="">Seleccionar tipo...</option>
                <option value="Alumno">👨‍🎓 Alumno</option>
                <option value="Docente">👨‍🏫 Docente</option>
                <option value="Padre">👨‍👩‍👧‍👦 Padre de Familia</option>
              </select>
            </div> */}

            <div className="form-group">
              <label htmlFor="fullName">Nombre</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className="form-control"
                placeholder="Ingrese nombre completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>
           
            <div className="form-group">
              <label htmlFor="lastname">Apellidos</label>
              <input
                type="text"
                id="Apellidos"
                name="Apellidos"
                className="form-control"
                placeholder="Ingrese apellido"
                onChange={(e) => setApellido(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Carnet</label>
              <input
                id="Carnet"
                name="Carnet"
                className="form-control"
                placeholder="1390548"
                onChange={(e) => setCarnet(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="correo@ejemplo.com"
                onChange={(e) => setcorreo(e.target.value)}
                required
              />
            </div>
           
            <div className="form-group">
              <label htmlFor="Contraseña">Contraseña</label>
              <input
                type="Contraseña"
                id="Contraseña"
                name="Contraseña"
                className="form-control"
                placeholder="*******"
                onChange={(e) => setcontrasena(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-control"
                placeholder="Número de teléfono"
                onChange={(e) => setTelefono(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="grade">Curso</label>
              <select
                id="grade"
                name="grade"
                className="form-control"
                onChange={(e) => setCurso(e.target.value)}
              >
                <option value="">Seleccionar Curso...</option>
                <option value="1° Secundaria">1° Secundaria</option>
                <option value="2° Secundaria">2° Secundaria</option>
                <option value="3° Secundaria">3° Secundaria</option>
                <option value="4° Secundaria">4° Secundaria</option>
                <option value="5° Secundaria">5° Secundaria</option>
                <option value="6° Secundaria">6° Secundaria</option>
              </select>
            </div>

            <button type="submit" className="btn-submit">
              <UserPlus size={20} />
              Confirmar Inscripción
            </button>
          </form>
        </div>

        <div className="participants-list">
          <div className="list-header">
            <h4>Estudiantes Registrados</h4>
          </div>
          <div className="participants-items">
            {estudiantes.map((participant) => (
              <div key={participant.id_estudiante} className="participant-item">
                <div className="participant-info">
                  <div className="participant-avatar">{participant.avatar}</div>
                  <div>
                    <div className="participant-name">{participant.nombre}</div>
                    <div className="participant-details">
                      Estudiante - {participant.curso } - {participant.correo} - {participant.carnet}
                    </div>
                  </div>
                </div>
                {/* <div className={`participant-status ${participant.status.toLowerCase()}`}>
                  {participant.status === 'Confirmado' ? (
                    <>
                      <Check size={16} />
                      Confirmado
                    </>
                  ) : (
                    <>
                      <Clock size={16} />
                      Pendiente
                    </>
                  )}
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EstudiantesPage;