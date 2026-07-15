import { useState } from 'react'
import { Proyectos } from '../Components/Proyectos'
import { Skills } from './Skills'
import { Estudios } from '../Components/Estudios' // Importamos el nuevo componente
import { Experiencia } from '../Components/Experiencia' // Ajusta la ruta si es necesario

import '../Styles/Home.css'
import { Descripcion } from '../Components/Descripcion' // Ajusta la ruta a tu estructura
export const Home = () => {
  const [seccionActiva, setSeccionActiva] = useState('habilidades');
  // 1. Creamos una función que evalúa el estado y devuelve el componente correspondiente

const renderizarSeccion = () => {

    switch (seccionActiva) {

      case 'descripcion':



        return <Descripcion />; // 👈 ¡Agregado con éxito!
      case 'experiencia':
        return <Experiencia />;
      case 'habilidades':
        return <Skills />;
      case 'proyectos':
        return <Proyectos />;
      case 'estudios':
        return <Estudios />;

      default:
        return <Skills />;
    }
  };


  return (
    <div>
      <div className="header">
        <a className="image"  href='https://www.linkedin.com/in/cristian-monzon1055/'>
          <img className="img1" src="https://i.ibb.co/35bDkyS9/perfil.jpg" alt="Perfil" />
          <img className="img2" src="https://static.wikia.nocookie.net/my-miis/images/f/fe/Iwata_%28switch%29.png" alt="Mii Iwata"/>
        </a>
        <div className="parte2_header">
                <div className="contenedor-titulo-wii">

                  <h1 className="titulo">Cristian Monzon <br />Cyber cecurity Trainee - Part Time Full stack </h1>
                </div>
        <div className="menu">
          <div
            className={`boton ${seccionActiva === 'experiencia' ? 'activo' : ''}`}
            onClick={() => setSeccionActiva('experiencia')}
          >
            Experiencia
          </div>
          <div
            className={`boton ${seccionActiva === 'habilidades' ? 'activo' : ''}`}
            onClick={() => setSeccionActiva('habilidades')}
          >
            Habilidades
          </div>
          <div
            className={`boton ${seccionActiva === 'proyectos' ? 'activo' : ''}`}
            onClick={() => setSeccionActiva('proyectos')}
          >
            Proyectos
          </div>
          <div
            className={`boton ${seccionActiva === 'estudios' ? 'activo' : ''}`}
            onClick={() => setSeccionActiva('estudios')}
          >
            Formaciones y Estudios
          </div>
          <div
            className={`boton ${seccionActiva === 'descripcion' ? 'activo' : ''}`}
            onClick={() => setSeccionActiva('descripcion')}
          >
            Descripción
          </div>
        </div>
        </div>
      </div>
      {/* 2. Llamamos a la función dentro del body */}
      <div className="body">
        {renderizarSeccion()}
      </div>
      <div className="footer">
        <div className="circulo1">Info:</div>
        <div className="circulo2"></div>
        <div className="texto-footer">
          C : derechos reservados a C <br />
          2026 <br />
          Contacto <br />
          Numero: (+57)3107883038 <br />
          Correo: Kriz.monz707@gmail.com
        </div>
        <div className="circulo2">
          <img src="" alt="" />
        </div>
        <div className="circulo1">Instagram</div>
      </div>
    </div>
  )
}