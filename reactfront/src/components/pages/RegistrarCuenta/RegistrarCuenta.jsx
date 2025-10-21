import { useState } from 'react';
import './RegistrarCuenta.css'
import axios from 'axios';
import Swal from 'sweetalert2'
import { Link, Navigate, useNavigate } from 'react-router-dom';


const URI = "http://localhost:8000/usuarios/"

export default function RegistrarCuenta() {


    const [nombre, setNombre] = useState();
    const [apellido, setApellido] = useState();
    const [correo, setcorreo] = useState();
    const [contrasena, setcontrasena] = useState();

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userDates = {
            nombre: nombre,
            correo: correo,
            apellido: apellido,
            contrasena: contrasena,
            estado: "ACTIVO",
            rol: "PADRE"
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
                title: "Su cuenta a sido registrado correctamente",
                showConfirmButton: false,
                timer: 2000
            }).then(() => {
                navigate('/login')
            });

        } catch (error) {
            console.error("erro:", error)
        }
    };

    return (
        <div className="register-container">
            <div className="register-box">
                <div className="register-header">
                    <div className="icon-circle">🎉</div>
                    <h2 className="register-title">Crea tu cuenta</h2>
                    <p className="register-subtitle">¡Únete a nosotros y disfruta de todos los beneficios!</p>
                </div>

                <div className="register-form">
                    <div className="form-row">
                        <div className="input-group">
                            <label>Nombre</label>
                            <input
                                type="text"
                                name="nombre"
                                placeholder="Tu nombre"
                                onChange={(e) => setNombre(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Apellido</label>
                            <input
                                type="text"
                                name="apellido"
                                placeholder="Tu apellido"
                                onChange={(e) => setApellido(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Correo electrónico</label>
                        <input
                            type="email"
                            name="correo"
                            placeholder="ejemplo@correo.com"
                            onChange={(e) => setcorreo(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Contraseña</label>
                        <input
                            type="password"
                            name="contrasena"
                            placeholder="Mínimo 8 caracteres"
                            onChange={(e) => setcontrasena(e.target.value)}
                            minLength={3}
                            required
                        />
                        <span className="input-hint">Debe tener al menos 3 caracteres</span>
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="btn-register"

                    >
                        Crear cuenta
                    </button>
                </div>

                <div className="register-footer">
                    <p>¿Ya tienes una cuenta?<Link to='/login'>Inicia sesión aquí</Link></p>
                </div>
            </div>
        </div>
    );
}