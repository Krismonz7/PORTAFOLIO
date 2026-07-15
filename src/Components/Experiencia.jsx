import '../Styles/Experiencia.css'

export const Experiencia = () => {
  // Lista de tus experiencias laborales o proyectos freelance
  const experiencias = [
    {
      cargo: 'Desarrollador Frontend',
      empresa: 'Empresa o Freelance',
      periodo: '2025 - Presente',
      icono: '💼' // Puedes cambiarlo por una URL de imagen/logo si lo prefieres
    },
    {
      cargo: 'Diseñador UI/UX',
      empresa: 'Estudio Creativo',
      periodo: '2024 - 2025',
      icono: '🎨'
    },
    {
      cargo: 'Soporte Técnico',
      empresa: 'TecnoSoluciones',
      periodo: '2023',
      icono: '🛠️'
    }
  ];

  return (
    <div className="experiencia-container animacion-entrada">
      <h2 className="experiencia-titulo">Mi Experiencia</h2>
      
      <div className="tarjetas-experiencia">
        {experiencias.map((exp, index) => (
          <div className="tarjeta-experiencia" key={index} href={exp.link}>
            <div className="experiencia-icono-wrapper">
              <span className="experiencia-icono">{exp.icono}</span>
            </div>

            <div className="info-experiencia">
              <h3>{exp.cargo}</h3>
              <h4>{exp.empresa}</h4>
              <p>{exp.periodo}</p>
            </div>
          </div>
        ))}
      </div>
      
      
    </div>
  )
}