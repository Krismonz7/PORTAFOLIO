import { useState, useEffect } from 'react';
import data from '../fake_api/data.json'

export const Proyectos = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // Creamos un intervalo para actualizar el estado cada 1000 ms (1 segundo)
        const timer = setInterval(() => {
        setTime(new Date());
        }, 1000);

        // Limpiamos el intervalo si el componente se desmonta para evitar fugas de memoria
        return () => clearInterval(timer);
    }, []);

        // Formateamos la hora en formato de 24 horas (HH:MM:SS)
    const formattedTime = time.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
  
  return (
    <div className='animacion-entrada'>

        <div className="tarjetas">

            {data.data.map((proye, index) => (
              <div className="tarjeta" key={index}>
                <img
                  className="imagen_tarjeta"
                  src={proye.imagen}
                  alt={proye.titulo_proyecto}
                />

                <div className="info">
                  <h3>{proye.titulo_proyecto}</h3>
                  <p>{proye.descripcion_proyecto}</p>
                </div>
              </div>
          ))}
            
          </div>

          <div class="contenedor-trapecio">
            <div class="trapecio-wii"> {formattedTime} </div>
          </div>

    </div>
  )
}
