import Card from "../components/Card"
import SoporteTecnico from "../assets/imgs/soporte_tecnico.png"
import Software from "../assets/imgs/software.jpg"
import IA_Negocio from "../assets/imgs/ia_negocio.jpg"
import IA_Daily from "../assets/imgs/ia_daily.png"


function Servicios() {

  return (
      <div>
            <h1>Servicios</h1>
            <div>
              <h2>Soporte Técnico - IT</h2>
                <Card 
                    title="Instalación y Reparacion de Dispositivos."
                    subtitle="
                    Computadoras
                    Laptops
                    Celulares
                    Tablets
                    Pantallas
                    Y mas.
                    "
                    imageUrl={SoporteTecnico}
                    imgPosition="after"
                />
                <Card 
                    title="Instalación y Gestión Software."
                    subtitle="Instalación y configuración De:
                    Sistemas Operativos.
                    Programas
                    Aplicaciones
                    Servicios
                    Redes.
                    "
                    imageUrl={Software}
                    imgPosition="after"
                />
            </div>
            
            <div>
              <h2>Consultor en IA</h2>
                <Card 
                    title="IA aplicada en tu Negocio."
                    subtitle="
                    Automatización de procesos de negocio.
                    Prompt Engineering.
                    Integración de herramientas de IA en tu negocio.
                    Análisis de casos.
                    Control y Optimizacion."
                    imageUrl={IA_Negocio}
                />
                <Card 
                    title="IA aplicada en tu vida cotidiana."
                    subtitle="
                    Tecnologías Útiles.
                    Casos de Uso.
                    Orientación en el uso de la IA.
                    Buenas practicas.
                    Control en la privacidad y la seguridad de tus datos personales."
                    imageUrl={IA_Daily}
                />
            </div>
            {/* Pie Pagina */}
        </div>
  )
}

export default Servicios