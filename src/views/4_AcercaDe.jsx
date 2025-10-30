import Card from "../components/Card"
import Experiencia from "../assets/imgs/exp_data_analitics.png"
import ING_IA from "../assets/imgs/ai_eng.png"
import TECNICO_COMP from "../assets/imgs/tecnico_cavil.jpg"

function AcercaDe() {

  return (
    <>
      <div>
            <h2>AcercaDe</h2>
            <Card 
            title="Sergio Ernesto Tinoco Videgaray"
            subtitle="Ingeniero en Inteligencia Artificial
Técnico en Computación"
            description="Soy un computólogo apasionado por la tecnología y la inovación. 
Tengo experiencia en el analisis, diseño, desarrollo y mantenimiento de sistemas computacionales, así como las TIC y la automaticación de procesos. "
            />
            <Card 
            title="Experiencia"
            subtitle="Analista de Datos de Fenotipado Digital 
CIC IPN"
            description="-Recopilacion de datos desde dispositivos móviles
-Analisis, diseño y desarrollo de programas para el procesamiento de datos de fenotipado digital
-Gestion de datos desde una base de datos resmota a una base de datos local
-Analisis de resultados de fenotipado digital para articulos cientificos.
"
            imageUrl={Experiencia}
            imgPosition="after"
            />
            <div>
              <h2>Eduación</h2>
              <Card 
                title="Ingenería en Inteligencia Artificial"
                subtitle="Escuela Superior de Cómputo (ESCOM) - IPN"
                description="Proyecto de tesis: Herramienta para estudiantes e IA de borde."
                imageUrl={ING_IA}
              />
              <Card 
                title="Técnico en computación"
                subtitle="Centro de Estudios Científicos y Tecnológicos N°8  08/2016 - 06/2019"
                description="Proyecto de tesis: Herramienta para estudiantes e IA de borde."
                imageUrl={TECNICO_COMP}
              />
            </div>
            <div>
              <h2>Certificados</h2>
              <Card 
                title="Desarrollo de aplicaciones móviles"
                subtitle="Google"
                description="Planeación, análisis, diseño y desarrollo de sistemas computacionales móviles en diferentes plataformas tanto para Android como para IOs."
                buttonText="Ver certificado"
                btnLink="https://skillshop.exceedlms.com/student/award/aM4Li1YTT5QkBGfSscBnThpg"
              />
              <Card 
                title="Diseño de Prompt en Vertex AI."
                subtitle="Google"
                description="Se realizó un curso en Google Cloud para el analisis y diseño de prompts mediante la plataforma de Vertex AI así como las aplicaciones responsables de los modelos le lenguaje largos (LLM)."
                buttonText="Ver certificado"
                btnLink="https://www.cloudskillsboost.google/public_profiles/73a0be18-fe26-451a-b8ad-b0a3c05052eb/badges/16389846?locale=es&trk=public_profile_see-credential"
              />
              <Card 
                title="Conceptos Básicos de Redes."
                subtitle="CISCO Networking Academy."
                description="Se realizó un curso en CISCO para el analisis y la aplicación de conceptos fundamentales en las redes de computadoras y sus aplicaciones en la actualidad."
                buttonText="Ver certificado"
                btnLink="https://www.credly.com/badges/db67ca1a-58a1-4865-8855-1dcb8e8c2725"
              />
            </div>
              <div>
              <h2>Habilidades</h2>
              <Card 
                title="Habilidades Duras"
                description="Idiomas: español (nativo), Ingles intermedio. Lenguajes: Python, JavaScript, C/C++, Java, SQL. Programas, Frameworks: Microsoft Office, Android Studio, React, Angular, Django."
              />
              <Card 
                title="Habilidades Blandas"
                description="Compromiso, Solución de problemas, Colaboración, Gestión del estrés, Pensamiento analítico, Gestión del tiempo, Liderazgo, Adaptación al cambio, Creatividad."
              />
            </div>
             {/* Pie Pagina */}
        </div>
    </>
  )
}

export default AcercaDe