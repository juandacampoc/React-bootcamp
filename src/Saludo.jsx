const Saludo = ({ mensaje = "Hola visitante", color }) => {
    return (
      <div className="saludo" style={{color: color}}>
        <h2>{mensaje}</h2>
      </div>
    )
  }
  
  export default Saludo