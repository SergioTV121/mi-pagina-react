import { useState } from 'react'
import './App.css'
import Inicio from './views/1_Inicio'
import Servicios from './views/2_Servicios'
import Recursos from './views/3_Recursos'
import AcercaDe from './views/4_AcercaDe'
import Contacto from './views/5_Contacto'

function App() {
  const [activeTab, setActiveTab] = useState("incio")

  const renderContent = () => 
  {
    switch(activeTab)
    {
      case "inicio":
        return <Inicio/>;
      case "servicios":
        return <Servicios/>;
      case "recursos":
        return <Recursos/>;
      case "acercaDe":
        return <AcercaDe/>;
      case "contacto":
        return <Contacto/>;
      default:
        return <Inicio/>;
    }
  }

  return (
    <>
      <div>
        <nav>
        <button onClick={() => setActiveTab("inicio")} className='nav-btn'>Inicio</button>
        <button onClick={() => setActiveTab("servicios")} className='nav-btn'>Servicios</button>
        <button onClick={() => setActiveTab("recursos")} className='nav-btn'>Recursos</button>
        <button onClick={() => setActiveTab("acercaDe")} className='nav-btn'>Acerca De</button>
        <button onClick={() => setActiveTab("contacto")} className='nav-btn'>Contacto</button>
      </nav>
        <main>
        {renderContent()}
      </main>
        {/* Pie Pagina */}
      </div>
    </>
  )
}

export default App
