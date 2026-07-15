import '../Styles/Skills.css'

export const Skills = () => {
  // Lista de habilidades de ejemplo (puedes añadir o modificar las tuyas)
  const habilidades = [

    { nombre: 'React', nivel: 'Intermedio', icono: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { nombre: 'JavaScript', nivel: 'Avanzado', icono: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { nombre: 'CSS3', nivel: 'Avanzado', icono: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { nombre: 'HTML5', nivel: 'Avanzado', icono: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { nombre: 'Git', nivel: 'Intermedio', icono: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' }

  ];
  return (
    <div className="skills-container animacion-entrada">

      <h2 className="skills-titulo">Mis Habilidades</h2>
      <div className="tarjetas-skills">
        {habilidades.map((skill, index) => (
          <div className="tarjeta-skill" key={index}>
            <div className="skill-icono-wrapper">
              <img
                className="imagen_skill"
                src={skill.icono}
                alt={skill.nombre}

              />
            </div>
            <div className="info-skill">
              <h3>{skill.nombre}</h3>
              <p>{skill.nivel}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}