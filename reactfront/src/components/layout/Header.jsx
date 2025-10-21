import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URI = `http://localhost:8000/usuarios/`;
const STATIC_PATH = '/public/'; // <-- Esta debe coincidir con la config de Express

const Header = () => {


  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const [logoPath, setLogoPath] = useState();

  const logo = localStorage.getItem("logo_path");
  
  const role = localStorage.getItem("rol");
  const nombre = localStorage.getItem("nombre");
  const apellido = localStorage.getItem("apellido");

  const logout = () => {
    Swal.fire({
      title: "¿Estas seguro de cerrar sesión?",
      text: "Deberás volver a ingresar los datos para acceder nuevamente",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, cerrar sesión"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Sesión cerrada",
          text: "Hasta pronto",
          icon: "success"
        }).then(() => {
          localStorage.clear(); // 👈 limpiamos sesión
          navigate('/login');
        });
      }
    });
  };

  // Cerrar menú si se hace clic fuera
  useEffect(() => {
    setLogoPath(logo)
    console.log(logo)
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fullLogoUrl = logoPath
    ? `http://localhost:8000${STATIC_PATH}${logoPath}`
    : null; // Será null mientras no se cargue

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">EduEvents</div>
        <ul className="nav-links">
          <li><Link to="/home">Inicio</Link></li>
          <li><Link to="/events">Eventos</Link></li>

          <li><Link to="/estudiantes">Estudiantes</Link></li>
          <li><Link to="/reports">Reportes</Link></li>
          <li><Link to="/users">Usuarios</Link></li>

          <li><Link to="/calendar">Calendario</Link></li>
          <li><Link to="/reports">Reportes</Link></li>

        </ul>

        {/* Perfil con menú desplegable */}
        <div className="profile-container" ref={menuRef}>
          <div className="profile-info" onClick={() => setMenuOpen(!menuOpen)}>
              <strong className="profile-role">{nombre || "Invitado"} {apellido}</strong>
            <div className="profile-circle">
              <img
              className='imgperfil'
                src={fullLogoUrl}
                alt={`Logo de `}
                // Opcional: Define estilos o className para el tamaño del logo
                style={{ maxWidth: '70px', maxHeight: '70px' }}
              />
              {/* {nombre ? nombre.charAt(0).toUpperCase() : "U"} */}
            </div>
            {/* <strong className="profile-role">{role || "Invitado"}</strong> */}
          </div>

          {menuOpen && (
            <div className="profile-menu">
              <p className="profile-name">{nombre || "Usuario"} {apellido}</p>
              <p className="profile-role-menu">{role || "Rol desconocido"}</p>
              <Link to="/profile">Perfil</Link>
              <button onClick={logout}>Cerrar Sesión</button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
