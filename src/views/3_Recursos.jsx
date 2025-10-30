import Card from "../components/Card"
import Software_Dev from "../assets/imgs/resources_dev.png"
import AI_Dev from "../assets/imgs/resources_ia.jpeg"
import Mobile_Apps from "../assets/imgs/resources_movile.png"
import Networks from "../assets/imgs/redes_comp.png"
import Databases from "../assets/imgs/bd.png"
import Tech_Support from "../assets/imgs/soporte.gif"

function Recursos() {

  return (
    <>
      <div>
            <h2>Proyectos</h2>
            <div>
              <h3>Repositorios</h3>
                <Card 
                    title="Desarrollo de Software."
                    subtitle="Practicas y programas desarrolladas en lenguajes como: C, C++, C#, Java, JavaScript, Kotlin, Python y PHP."
                    imageUrl={Software_Dev}
                />
                <Card 
                    title="Inteligencia Artificial."
                    subtitle="Prácticas y programas realizados en diferentes entornos y lenguajes para la automatizacion de procesos e integración de modelos de IA."
                    imageUrl={AI_Dev}
                />
                <Card 
                    title="Aplicaciones Móviles."
                    subtitle="Aplicaciones para dispositivos Android realizadas en lenguajes Java y Kotlin."
                    imageUrl={Mobile_Apps}
                />
                <Card 
                    title="Redes de Computadoras."
                    subtitle="Practicas y programas realizados en diferentes cursos de redes de computadoras.-"
                    imageUrl={Networks}
                />
                <Card 
                    title="Bases de Datos."
                    subtitle="Practicas y modelos de bases de datos desarrollados en distintos sistemas,"
                    imageUrl={Databases}
                />
                <Card 
                    title="Soporte Técnico."
                    subtitle="Casos de éxito documentados mediante reportes técnicos."
                    imageUrl={Tech_Support}
                />
            </div>
            {/* Pie Pagina */}
        </div>
    </>
  )
}

export default Recursos