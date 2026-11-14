import { DatabaseZap } from "lucide-react";
import { Link } from "react-router-dom";

import "../estilos/Header.css";

export function Header(){
    return (
        <header className="header-container">
            <div className="header-logo">
                <DatabaseZap size={35} color="#333"/>
                <h1 className="header-title">ISS Soluciones Tecnológicas</h1>
            </div>
            <div className="header-categories">
                <ul className="header-categories-list">
                    <li className="menu-item">
                        <Link to="/ISS-Soluciones-Landing/" className="nav-link">
                            Inicio
                        </Link>
                    </li>
                    <li className="menu-item">
                        <Link to="/ISS-Soluciones-Landing/Productos" className="nav-link">
                            Productos
                        </Link>
                    </li>
                    <li className="menu-item has-dropdown">
                        <Link to="/ISS-Soluciones-Landing/Servicios" className="nav-link">
                            Servicios
                        </Link>
                        
                        <div className="dropdown-menu">
                            <div className="dropdown-container">
                                <div className="dropdown-column fisicos">
                                    <div className="column-header">
                                        <span className="badge-bar border-blue"></span>
                                        <h2>Servicios Físicos</h2>
                                    </div>
                                    <div className="services-list">
                                        <ul className="list-container">
                                            <li className="card-wrapper">Capacitaciones</li>
                                            <ul className="list-capacitaciones">
                                                <li className="card-wrapper">Fundamentos de Programación</li>
                                                <li className="card-wrapper">Python para Principiantes</li>
                                                <li className="card-wrapper">HTML + CSS para Principiantes</li>
                                            </ul>
                                            <li className="card-wrapper">Mantenimiento PCs</li>
                                            <li className="card-wrapper">Soporte Técnico (Presencial)</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="dropdown-column digitales">
                                    <div className="column-header">
                                        <span className="badge-bar border-green"></span>
                                        <h2>Servicios Digitales</h2>
                                    </div>
                                    <div className="services-list">
                                        <ul className="list-container">
                                            <li className="card-wrapper green">Diseño Web</li>
                                            <li className="card-wrapper green">Hosting y Dominios</li>
                                            <li className="card-wrapper green">Apps Móviles (Android)</li>
                                            <li className="card-wrapper green">Apps Web (API)</li>
                                            <li className="card-wrapper green">Programas de baja y mediana escala</li>
                                            <li className="card-wrapper green">Soporte Técnico (Virtual)</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="menu-item">
                        <Link to="/ISS-Soluciones-Landing/blog" className="nav-link">
                            Blog
                        </Link>
                    </li>
                    <li className="menu-item">
                        <Link to="/ISS-Soluciones-Landing/sobre-nosotros" className="nav-link">
                            Sobre Nosotros
                        </Link>
                    </li>
                    <li className="menu-item">
                        <Link to="/ISS-Soluciones-Landing/contacto" className="nav-link">
                            Contacto
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    )
}