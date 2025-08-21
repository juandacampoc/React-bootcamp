import './App.css'
import Descripcion from './Descripcion.jsx'
import Saludo from './Saludo.jsx'

const Mensaje = () => {
  return (
    <h1>Mensaje componente 1</h1>
  )
}


const Mensaje2 = () =>{
  return (
    <h2>Mensaje componente 2</h2>
  )
}

function App() {

  return (
    <>
     <Saludo color="red" mensaje="Hoja Juanda"/>
     <Mensaje />
     <Mensaje2 />
     <Descripcion color="red" message="Esto es una descripcion" />
     <Descripcion color="blue" message="Esto es otra descripcion diferente" />
     <Descripcion color="yellow" message="Esto tercera descripcion" />
    </>
  )
}

export default App
