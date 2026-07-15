import '../Styles/Estudios.css'

export const Estudios = () => {
  // Aquí puedes añadir tus estudios reales
  const estudios = [
    {
      titulo: 'Tecnología en Desarrollo de Software',
      institucion: 'SENA (Servicio Nacional de Aprendizaje)',
      periodo: '2024 - 2026',
      descripcion: 'Enfoque en desarrollo de aplicaciones web, bases de datos relacionales, metodologías ágiles (Scrum) y arquitectura de software.',
      icono: '🎓' // Puedes cambiarlo por una URL de imagen si lo prefieres
    },
    {
      titulo: 'Curso Profesional de Frontend con React',
      institucion: 'Platzi / Udemy',
      periodo: '2025',
      descripcion: 'Especialización en desarrollo de interfaces SPA dinámicas, gestión de estados globales, hooks personalizados y optimización de rendimiento en producción.',
      icono: '💻'
    }
  ];

  return (
    <div className="estudios-container animacion-entrada">
      <h2 className="estudios-titulo">Formación y Estudios</h2>
      
      <div className="tarjetas-estudios">
        {estudios.map((estudio, index) => (
          <div className="tarjeta-estudio" key={index}>
            <div className="estudio-icono-wrapper">
              <span className="estudio-icono">{estudio.icono}</span>
            </div>

            <div className="info-estudio">
              <div className="estudio-header">
                <h3>{estudio.titulo}</h3>
                <span className="estudio-periodo">{estudio.periodo}</span>
              </div>
              <h4>{estudio.institucion}</h4>
              <p>{estudio.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}