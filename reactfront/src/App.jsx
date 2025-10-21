import React from 'react';
import { BrowserRouter, Route, Link, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './components/pages/HomePage';
import ReportsPage from './components/pages/ReportsPage';
import './App.css';
import Login from './Login/Login';
import LayoutWrapper from './components/LayoutWrapper/LayoutWrapper';
import RegistrarCuenta from './components/pages/RegistrarCuenta/RegistrarCuenta';
import PadreView from './components/pages/PadreView/PadreView';
import EventsPage from './components/pages/Eventos/EventsPage';
import CalendarPage from './components/pages/Calendar/CalendarPage';
import UsersPage from './components/pages/UsuariosPage/UsersPage';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import EstudiantesPage from './components/pages/Estudiantes/EstudiantesPage';

function App() {
  return (

    <Routes>

      <Route path="/*" element={<Login />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/registro"
        element={
          <PublicRoute>
            <RegistrarCuenta />
          </PublicRoute>
        }
      />
      <Route path="/portalPadres" element={<PadreView />} />

      
      {/* ! Rutas protegidas */}
      <Route element={<LayoutWrapper />}>

        <Route path="/home" element={<PrivateRoute><HomePage /></PrivateRoute>} />

        <Route
          path="/events"
          element={
            <PrivateRoute>
              <EventsPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/estudiantes"
          element={
            <PrivateRoute>
              <EstudiantesPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/calendar"
          element={
            <PrivateRoute>
              <CalendarPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <ReportsPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/users"
          element={
            <PrivateRoute>
              <UsersPage />
            </PrivateRoute>
          }
        />

      </Route>

    </Routes>
  );
}

export default App;