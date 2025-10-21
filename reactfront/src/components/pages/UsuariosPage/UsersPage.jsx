import React, { useEffect, useState } from 'react';
import { UserPlus, Edit, Trash2, Search } from 'lucide-react';
import './UsersPage.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'

const URI = 'http://localhost:8000/usuarios/'


const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('Todos');

  const [usuarios, setUsuarios] = useState([]);


  const [nombre, setNombre] = useState();
  const [apellido, setApellido] = useState();
  const [correo, setcorreo] = useState();
  const [contrasena, setcontrasena] = useState();
  const [rol, setRol] = useState();
  const [estado, setEstado] = useState();


  const [showForm, setShowForm] = useState(false);
  const [editEvent, setEditEvent] = useState(null);

  const roles = [
    {
      id: 'Directivo',
      icon: '👨‍💼',
      name: 'Directivo',
      description: 'Administrador del sistema con acceso completo',
      permissions: [
        'Crear y eliminar eventos',
        'Gestionar usuarios',
        'Ver todos los reportes',
        'Configurar sistema',
        'Aprobar presupuestos',
        'Acceso total a analytics',
      ],
    },
    {
      id: 'Docente',
      icon: '👨‍🏫',
      name: 'Docente',
      description: 'Coordinador de eventos y actividades',
      permissions: [
        'Crear eventos de su área',
        'Modificar eventos asignados',
        'Gestionar inscripciones',
        'Ver reportes de sus eventos',
        'Enviar comunicaciones',
        'Evaluar participantes',
      ],
    },
    {
      id: 'Alumno',
      icon: '👨‍🎓',
      name: 'Alumno',
      description: 'Participante activo en eventos escolares',
      permissions: [
        'Ver eventos disponibles',
        'Inscribirse en eventos',
        'Ver su calendario personal',
        'Recibir notificaciones',
        'Evaluar eventos',
        'Ver certificados',
      ],
    },
    {
      id: 'Padre',
      icon: '👨‍👩‍👧‍👦',
      name: 'Padre de Familia',
      description: 'Seguimiento de actividades de sus hijos',
      permissions: [
        'Ver eventos de sus hijos',
        'Inscribir a sus hijos',
        'Recibir notificaciones',
        'Ver reportes de participación',
        'Comunicarse con docentes',
        'Autorizar participaciones',
      ],
    },
  ];

  const fetchUsuarios = async () => {
    try {
      const response = await axios.get(URI);

      if (!response) {
        throw new Error('Fallo la cargar datos de los usuarios');
      }
      setUsuarios(response.data);

    } catch (error) {
      console.error("Error al obtener usuarios");
    } finally {
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editEvent?.nombre) {

      const updatedUserDates = {

        nombre: nombre,
        correo: correo,
        apellido: apellido,
        contrasena: contrasena,
        estado: estado,
        rol: rol
      };

      try {
        const resUser = await axios.put(`${URI}/${editEvent.id_usuario}`, updatedUserDates, {
          headers: {
            'Content-Type': 'application/json',
          },
        });


        console.log(resUser);
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Usuario Actualizado correctamente",
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          // navigate('/events')
          fetchUsuarios();
          setShowForm(false);
        });

      } catch (error) {
        console.error("error al actualizar:", error)
        Swal.fire("Error", "No se pudo actualizar el evento.", "error");
      }
    } else {

      const userDates = {
        nombre: nombre,
        correo: correo,
        apellido: apellido,
        contrasena: contrasena,
        estado: estado,
        rol: rol
      };


      try {
        const resUser = await axios.post(URI, userDates, {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log(resUser);
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Usuario registrado correctamente",
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          // navigate('/login')
          fetchUsuarios();
          setShowForm(false);
        });

      } catch (error) {
        console.error("erro:", error)
      }
    }

  };

  return (
    <div className="users-page">
      <h1 className="page-title">Acceso Multiusuario</h1>

      <div className="roles-grid">
        {roles.map((role) => (
          <div key={role.id} className="role-card">
            <div className="role-icon">{role.icon}</div>
            <h3>{role.name}</h3>
            <p className="role-description">{role.description}</p>
            <div className="role-permissions">
              <strong>Permisos:</strong>
              <ul>
                {role.permissions.map((permission, index) => (
                  <li key={index}>{permission}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="users-management">
        <div className="management-header">
          <h2>Panel de Gestión de Usuarios</h2>
        </div>

        <div className="management-controls">
          <div className="search-filters">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="🔍 Buscar usuarios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="role-filter"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option>Todos los roles</option>
              <option>Directivos</option>
              <option>Docentes</option>
              <option>Alumnos</option>
              <option>Padres</option>
            </select>
          </div>
          <button className="btn-add-user" onClick={() => setShowForm(true)}>
            <UserPlus size={20} />
            Nuevo Usuario
          </button>
        </div>

        <div className="users-table">
          <div className="table-header">
            <div>Usuario</div>
            <div>Rol</div>
            <div>Estado</div>
            <div>Último Acceso</div>
            <div>Acciones</div>
          </div>

          {usuarios.map((user) => (
            <div key={user.id_usuario} className="table-row">
              <div className="user-cell">
                <div className="user-avatar">{user.avatar}</div>
                <div>
                  <div className="user-name">{user.nombre}</div>
                  <div className="user-email">{user.correo}</div>
                </div>
              </div>
              <div>{user.rol}</div>
              <div className={`user-status ${user.estado.toLowerCase()}`}>
                ● {user.estado}
              </div>
              <div className="last-access">
                {/* Corta el string desde el índice 0 hasta el 10, que es justo antes de la 'T' */}
                {user.updatedAt ? user.updatedAt.substring(0, 10) : 'N/A'}
              </div>              <div className="table-actions">
                <button className="btn-icon-small edit" onClick={() => { setEditEvent(user); setShowForm(true); }}>
                  <Edit size={16} />
                </button>
                <button className="btn-icon-small delete">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>


      {showForm && (
        <div className="modal-overlay" onClick={() => { setShowForm(false); setEditEvent(null); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="modal-header">
              <h2>{editEvent ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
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
                  <label htmlFor="title">Nombre del usuario</label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    defaultValue={editEvent?.nombre || ''}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Nombre del usuario"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="descripcion">Apellido del usuario</label>
                  <input
                    id="descripcion"
                    name="descripcion"
                    type="text"
                    defaultValue={editEvent?.apellido || ''}
                    onChange={(e) => setApellido(e.target.value)}
                    placeholder="Apellido del usuario"
                    required
                  />
                </div>



                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Correo </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder='user@gmail.com'
                      defaultValue={editEvent?.correo || ''}
                      onChange={(e) => setcorreo(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="date">contraseña </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      placeholder='********'
                      defaultValue={editEvent?.contrasena || ''}
                      onChange={(e) => setcontrasena(e.target.value)}
                      required
                    />
                  </div>

                </div>

                <div className="form-group">
                  {/* Etiqueta corregida para reflejar 'Estado del evento' */}
                  <label htmlFor="status">Estado del usuario</label>

                  <select
                    id="status"
                    name="estado"
                    onChange={(e) => setEstado(e.target.value)}
                    defaultValue={editEvent?.estado || ''}
                    required
                  >
                    <option value="" disabled>Selecciona un estado</option>

                    <option value="ACTIVO">Usuario Activo</option>
                    <option value="INACTIVO">Usuario Inactivo</option>
                  </select>
                </div>

                <div className="form-group">
                  {/* Etiqueta corregida para reflejar 'Estado del evento' */}
                  <label htmlFor="status">Elija el rol del usuario</label>

                  <select
                    id="status"
                    name="estado"
                    onChange={(e) => setRol(e.target.value)}
                    defaultValue={editEvent?.rol || ''}
                    required
                  >
                    <option value="" disabled>Selecciona un rol</option>

                    <option value="PROFESOR">Profesor</option>
                    <option value="DIRECTOR">Director</option>
                      <option value="PADRE">Padre</option>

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
                  {editEvent ? 'Guardar Cambios' : 'Registrar Usuario'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default UsersPage;