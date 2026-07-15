import { useState } from 'react';
import '../Styles/Descripcion.css';

export const Descripcion = () => {
  const [pestañaActiva, setPestañaActiva] = useState('perfil');

  return (
    <div className="wii-desc-wrapper animacion-entrada">
      {/* Marco contenedor que emula la pantalla del manual de operaciones de la Wii */}
      <div className="wii-manual-frame">
        
        {/* Encabezado azul característico de los manuales de Nintendo */}
        <header className="wii-manual-header">
          <span className="wii-brand">Mii perfil - </span>
          <h1 className="wii-manual-title">Manual de Operaciones: Desarrollador</h1>
        </header>

        <div className="wii-manual-body">
          {/* Columna izquierda: Menú de selección interactivo estilo Configuración de Consola */}
          <aside className="wii-manual-sidebar">
            <button 
              className={`wii-btn-nav ${pestañaActiva === 'perfil' ? 'wii-btn-active' : ''}`}
              onClick={() => setPestañaActiva('perfil')}
            >
              <span className="wii-bullet">🎯</span> Perfil Profesional
            </button>
            <button 
              className={`wii-btn-nav ${pestañaActiva === 'filosofia' ? 'wii-btn-active' : ''}`}
              onClick={() => setPestañaActiva('filosofia')}
            >
              <span className="wii-bullet">💡</span> Filosofía de Trabajo
            </button>
            <button 
              className={`wii-btn-nav ${pestañaActiva === 'sistema' ? 'wii-btn-active' : ''}`}
              onClick={() => setPestañaActiva('sistema')}
            >
              <span className="wii-bullet">⚙️</span> Info. del Sistema
            </button>
          </aside>

          {/* Columna derecha: El contenido dinámico que parece sacado de los cuadros de diálogo de la consola */}
          <main className="wii-manual-content">
            {pestañaActiva === 'perfil' && (
              <div className="wii-section-content">
                <div className="wii-warning-box">
                  <span className="wii-warning-icon">⚠️</span>
                  <div className="wii-warning-text">
                    <strong>INFORMACIÓN IMPORTANTE:</strong> Lea detalladamente las características de este espécimen antes de iniciar cualquier fase de producción de software.
                  </div>
                </div>
                <h2>¿Quién soy?</h2>
                <p>
                  Soy un apasionado del desarrollo frontend dedicado a construir experiencias web sumamente pulidas, limpias y agradables al tacto visual. 
                  Me obsesiona cuidar los pequeños detalles, las transiciones suaves y escribir código estructurado que rinda de manera excelente.
                </p>
                <p>
                  Considero que el software no solo debe ser funcional, sino también intuitivo y divertido de explorar. ¡Al igual que encender tu consola preferida!
                </p>
                <p>
                    Mas informacion aqui: <a href="https://www.linkedin.com/in/cristian-monzon1055/">Linkedlin</a>
                </p>
              </div>
            )}

            {pestañaActiva === 'filosofia' && (
              <div className="wii-section-content">
                <h2>Mi Enfoque de Desarrollo</h2>
                <div className="wii-grid-filosofia">
                  <div className="wii-card-mini">
                    <h3>Estética</h3>
                    <p>Interfaces que transmiten emociones y se sienten naturales desde el primer clic.</p>
                  </div>
                  <div className="wii-card-mini">
                    <h3>Rendimiento</h3>
                    <p>Optimización máxima. Menos fricción significa usuarios más felices.</p>
                  </div>
                </div>
                <blockquote className="wii-quote">
                  "Un diseño no está terminado cuando no hay nada más que añadir, sino cuando no queda nada que retirar."
                </blockquote>
              </div>
            )}

            {pestañaActiva === 'sistema' && (
              <div className="wii-section-content">
                <h2>Especificaciones de Hardware</h2>
                <table className="wii-specs-table">
                  <tbody>
                    <tr>
                      <td className="spec-label">Procesador Cerebral</td>
                      <td className="spec-val">Lógica analítica, resolución de problemas bajo presión</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Almacenamiento Activo</td>
                      <td className="spec-val">Constante curiosidad y aprendizaje autodidacta diario</td>
                    </tr>
                    <tr>
                      <td className="spec-label">GPU de Renderizado</td>
                      <td className="spec-val">Foco creativo con React, CSS avanzado y estructuración UI</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Conectividad</td>
                      <td className="spec-val">Trabajo en equipo de alta fidelidad, Git, Slack</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </main>
        </div>

        {/* Pie de página con el mítico botón de aceptar/atrás redondo gris de la Wii */}
        <footer className="wii-manual-footer">
          <div className="wii-footer-decor"></div>
          <div className="wii-back-btn-wrapper">
            <button className="wii-back-btn" onClick={() => window.alert("¡Gracias por el perfil!")}>
              Aceptar
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
};