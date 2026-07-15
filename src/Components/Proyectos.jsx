import data from '../fake_api/data.json'

export const Proyectos = () => {


  
  return (
    <div className='animacion-entrada'>

        <div className="tarjetas">

            {data.data.map((proye, index) => (
              <a className="tarjeta" key={index} href={proye.link}>
                <img
                  className="imagen_tarjeta"
                  src={proye.imagen}
                  alt={proye.titulo_proyecto}
                />

                <div className="info">
                  <h3>{proye.titulo_proyecto}</h3>
                  <p>{proye.descripcion_proyecto}</p>
                </div>
              </a>
          ))}
            
          </div>

          

    </div>
  )
}
