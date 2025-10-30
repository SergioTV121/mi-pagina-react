import Card from "../components/Card"
import AI_News from "../components/AI_News"
import SoporteTecnico from "../assets/imgs/soporte_tecnico.png"
import InicioIA from "../assets/imgs/inicio_ia.jpg"

function Inicio() {
  return (
    <>
      <div>
            <h2>Bienvenido</h2>
            <Card 
                title="Soporte Técnico"
                subtitle="Te brindamos asistencia técnica en dispositivos digitales:"
                description=" Computadoras
                              Laptops
                              Celulares
                              Tablets
                              Televisores
                              Impresoras
                              Y mas."
                imageUrl={SoporteTecnico}
                imgPosition="after"
            />
            <Card 
                title="Consultor en IA"
                subtitle="Te ayudamos a adaptarte a la era de la IA."
                description="
                IA aplicada en tu negocio.
                Prompt Engineering.
                Automatización de procesos.
                Sesiones Informativas.
                Orientación en el uso de la IA."
                imageUrl={InicioIA}
            />
            <AI_News/>
            {/* Pie Pagina */}
        </div>
    </>
  )
}

export default Inicio