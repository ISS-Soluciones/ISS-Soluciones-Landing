import { Footer } from "../componentes/Footer";
import { Header } from "../componentes/Header";
import { Link } from "react-router-dom";
import "../estilos/Productos.css";
import productosFrutas from "../assets/productosFrutas.png";
import productosHacking from "../assets/productosHacking.png";
import productosGameMap from "../assets/productosGameMap.png";

export function Productos() {
    return (
        <>
            <Header />
            <main className="main-content">
                <div className="title-section">
                    <h3>
                        <span className="nuestros">Nuestros<br /></span>
                        <span className="productos">Productos</span>
                    </h3>
                    <p>Échale un vistazo a algunos de los proyectos realizados por nuestro equipo.</p>
                </div>

                <section className="productos-section">
                    {/* Producto 1 */}
                    <a href="https://www.jallpaquilco.pe/" target="_blank" rel="noopener noreferrer" className="producto-card">
                        <div className="producto-image-container">
                            <img src={productosFrutas} alt="Plataforma de Frutas" className="producto-image" />
                        </div>
                        <div className="producto-info">
                            <h4 className="producto-title">Plataforma Showcase de Inventario</h4>
                            <p className="producto-description">
                                Sistema web comercial desarrollado para la empresa Jallp'a Quilco, optimizado con React, Vite y Supabase para la gestión y distribución de productos locales.
                            </p>
                        </div>
                    </a>

                    {/* Producto 2 */}
                    <Link to="/ISS-Soluciones-Landing/NetThreat-Vision" className="producto-card">
                        <div className="producto-image-container">
                            <img src={productosHacking} alt="Producto Hacking" className="producto-image" />
                        </div>
                        <div className="producto-info">
                            <h4 className="producto-title">NetThreat Vision</h4>
                            <p className="producto-description">
                                Herramienta de evaluación preventiva de vulnerabilidades y análisis de detección de amenazas activas.
                            </p>
                        </div>
                    </Link>

                    {/* Producto 3 */}
                    <a href="https://lirav-esan.github.io/map-front/#/login" target="_blank" rel="noopener noreferrer" className="producto-card">
                        <div className="producto-image-container">
                            <img src={productosGameMap} alt="Game Map" className="producto-image" />
                        </div>
                        <div className="producto-info">
                            <h4 className="producto-title">Plataforma de Mapas Interactivos</h4>
                            <p className="producto-description">
                                Plataforma web de mapas interactivos desarrollada en la Universidad ESAN, diseñada para apoyar la exploración y el grinding de tus juegos favoritos.
                            </p>
                        </div>
                    </a>
                </section>
            </main>
            <Footer />
        </>
    );
}