import { ArrowDownToLine, ArrowRight, Activity, ShieldCheck } from "lucide-react";
import { Footer } from "../componentes/Footer";
import { Header } from "../componentes/Header";
import "../estilos/NetThreatVision.css";

const accessRequest = "mailto:iss.solucionestecnologicas@gmail.com?subject=Solicitud%20de%20acceso%20a%20NetThreat%20Vision";

export function NetThreatVision() {
    return (
        <>
            <Header />
            <main className="netthreat-page">
                <section className="netthreat-hero">
                    <div className="netthreat-hero-inner">
                        <div className="netthreat-copy">
                            <p className="netthreat-eyebrow"><span /> ISS SOLUCIONES <span className="eyebrow-divider">/</span> CIBERSEGURIDAD</p>
                            <h1>NetThreat <span>Vision</span></h1>
                            <p className="netthreat-intro">
                                Visibilidad para anticiparse. Una herramienta de evaluación preventiva de vulnerabilidades y análisis de amenazas activas.
                            </p>
                            <div className="netthreat-actions">
                                <a className="netthreat-button" href={accessRequest}>
                                    <ArrowDownToLine size={18} aria-hidden="true" />
                                    Solicitar acceso
                                </a>
                                <a className="netthreat-text-link" href="#overview">
                                    Conocer la plataforma <ArrowRight size={16} aria-hidden="true" />
                                </a>
                            </div>
                            <p className="netthreat-release-note">Acceso coordinado con el equipo de ISS Soluciones</p>
                        </div>

                        <div className="netthreat-preview" aria-label="Vista ilustrativa del panel de NetThreat Vision">
                            <div className="preview-topbar">
                                <div className="preview-brand"><span className="preview-mark"><Activity size={17} /></span> NETTHREAT <b>VISION</b></div>
                                <span className="preview-live"><i /> SISTEMA ACTIVO</span>
                            </div>
                            <div className="preview-content">
                                <div className="preview-heading">
                                    <div><span className="preview-kicker">PANEL DE EVALUACIÓN</span><strong>Resumen de seguridad</strong></div>
                                    <span className="preview-period">VISTA GENERAL</span>
                                </div>
                                <div className="preview-metrics">
                                    <div className="preview-metric"><span>ESTADO</span><strong><ShieldCheck size={17} /> En revisión</strong></div>
                                    <div className="preview-metric"><span>ANÁLISIS</span><strong>Preventivo</strong></div>
                                </div>
                                <div className="preview-chart">
                                    <div className="chart-label"><span>Actividad de evaluación</span><span>ÚLTIMOS 7 DÍAS</span></div>
                                    <div className="chart-grid"><i /><i /><i /></div>
                                    <div className="chart-bars" aria-hidden="true">
                                        <span /><span /><span /><span /><span /><span /><span />
                                    </div>
                                    <div className="chart-days"><span>LUN</span><span>MAR</span><span>MIE</span><span>JUE</span><span>VIE</span><span>SAB</span><span>DOM</span></div>
                                </div>
                                <div className="preview-status"><span className="status-dot" /> Monitoreo preparado <span className="status-line" /></div>
                            </div>
                            <div className="preview-footer"><span>ISS SOLUCIONES TECNOLÓGICAS</span><span>NTV / 01</span></div>
                        </div>
                    </div>
                    <div className="netthreat-hero-index"><span>01</span> / 03</div>
                </section>

                <section className="netthreat-overview" id="overview">
                    <div className="overview-heading">
                        <p className="netthreat-section-label">PLATAFORMA</p>
                        <h2>Evalúa. Detecta. Actúa.</h2>
                    </div>
                    <p className="overview-description">
                        NetThreat Vision reúne herramientas para revisar la exposición, identificar señales de riesgo y dar contexto a los hallazgos de seguridad.
                    </p>
                    <div className="overview-details">
                        <article>
                            <span className="detail-number">01</span>
                            <h3>Evaluación preventiva</h3>
                            <p>Revisa vulnerabilidades antes de que se conviertan en un problema.</p>
                        </article>
                        <article>
                            <span className="detail-number">02</span>
                            <h3>Visibilidad de amenazas</h3>
                            <p>Analiza señales de actividad y posibles amenazas en el entorno.</p>
                        </article>
                        <article>
                            <span className="detail-number">03</span>
                            <h3>Acceso acompañado</h3>
                            <p>Solicita acceso y coordina la puesta en marcha con nuestro equipo.</p>
                        </article>
                    </div>
                </section>

                <section className="netthreat-download">
                    <div className="download-copy">
                        <p className="netthreat-section-label">ACCESO A NETTHREAT VISION</p>
                        <h2>Solicita la descarga del producto.</h2>
                        <p>El acceso se gestiona directamente con ISS Soluciones para orientarte durante la instalación y el inicio de uso.</p>
                    </div>
                    <a className="download-request" href={accessRequest}>
                        <span className="download-icon"><ArrowDownToLine size={21} aria-hidden="true" /></span>
                        <span><strong>Solicitar descarga</strong><small>Contactar con ISS Soluciones</small></span>
                        <ArrowRight className="download-arrow" size={19} aria-hidden="true" />
                    </a>
                </section>
            </main>
            <Footer />
        </>
    );
}