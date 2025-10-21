import React, { useState } from 'react'
import './Login.css'
import Swal from 'sweetalert2'
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const URI = 'http://localhost:8000/auth/';

const Login = () => {

    const [correo, setCorreo] = useState("");
    const [contrasena, setConrasena] = useState("");

    const navigate = useNavigate();



    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const res = await axios.post(URI, { correo, contrasena });
            if (res.data.status === "success") {

                const token = res.data.token;
                const rol = res.data.rol;
                const name = res.data.nombre;
                const apellido = res.data.apellido;
                const id_usuario = res.data.id_usuario;
                const logoPath = res.data.logo_path;


                localStorage.setItem('token', token);
                localStorage.setItem('nombre', name);
                localStorage.setItem('apellido', apellido);
                localStorage.setItem('rol', rol);
                localStorage.setItem('id_user', id_usuario);
                localStorage.setItem('logo_path', logoPath);

                console.log(logoPath)
                Swal.fire({
                    title: `BIENVENIDO "${name}"`,
                    text: `Has iniciado sesión como: ${rol}`,
                    icon: "success"
                }).then(() => {
                    if (rol == 'PADRE') {
                        navigate('/portalPadres')
                    } else {
                        navigate('/home')
                    }
                });
            } else {
                Swal.fire({
                    title: "Advertencia",
                    text: "Contraseña y/o usuario incorrectos",
                    icon: "warning"
                });
            }
        } catch (err) {
            console.error(err);
            alert("A error occurredaaaaaaaaaaaa");
        }

    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2 className="login-title">Sistema de Gestión de Eventos Escolares</h2>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label>Correo</label>
                        <input
                            type="text"
                            className='inputs'
                            placeholder="Ingrese su usuario"
                            onChange={(e) => setCorreo(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Contraseña</label>
                        <input
                            className='inputs'
                            type="password"
                            placeholder="Ingrese su contraseña"
                            onChange={(e) => setConrasena(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-login">Ingresar</button>
                </form>
                <div className="login-links">
                    <Link >¿Olvidó su contraseña?</Link>
                    <Link to='/registro' >Crear cuenta</Link>
                </div>
            </div>
        </div>
    );
}

export default Login
