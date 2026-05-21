import Despedida from "./Componentes/despedida"
import { Saludo } from "./Componentes/saludo"

function App() {

  return (
    <>
    <div className="contenedor saludo">
      <Saludo/>
    </div>
    <div className="contenedor despedida">
    <Despedida/>
    </div>
    </>
  )
}

export default App
