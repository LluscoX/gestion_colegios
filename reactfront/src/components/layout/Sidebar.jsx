import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Users, FileText, BarChart3, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const role = localStorage.getItem("userRole"); // 👈 obtenemos el rol

  // Menús comunes a todos
  const commonItems = [
    { path: '/', icon: Home, label: 'Inicio' },
  ];
  
  // Menús según rol
  const docenteItems = [
    { path: '/home', icon: Home, label: 'home' },
    { path: '/events', icon: Calendar, label: 'Eventos' },
    { path: '/estudiantes', icon: Users, label: 'Estudiantes' },
    { path: '/reports', icon: BarChart3, label: 'Reportes' },
    { path: '/users', icon: Settings, label: 'Usuarios' },
    { path: '/calendar', icon: Calendar, label: 'Calendario' },
    {  icon: Settings, label: 'Perfil' },
  ];

  const estudianteItems = [
    { path: '/profile', icon: Settings, label: 'Perfil' },
  ];

  const padreItems = [
    { path: '/reports', icon: BarChart3, label: 'Reportes' },
    { path: '/profile', icon: Settings, label: 'Perfil' },
  ];

  // Selección de menús dinámicamente
  let roleItems = [];
  if (role === "docente") roleItems = docenteItems;
  if (role === "estudiante") roleItems = estudianteItems;
  if (role === "padre") roleItems = padreItems;

  // Unimos los comunes con los específicos
  const menuItems = [...commonItems, ...roleItems];

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {docenteItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
