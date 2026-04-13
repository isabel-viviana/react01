import './Home.css'

function Home() {
  return (
    <div className="home">
      <h1>Explora el mundo de la tecnología</h1>

      <p>
        Aprende sobre desarrollo web, programación y herramientas modernas.
      </p>

      <div className="cards">

        <div className="card">
          <h3>Desarrollo Web</h3>
          <p>Creación de páginas y aplicaciones modernas</p>
        </div>

        <div className="card">
          <h3>Programación</h3>
          <p>Lógica, algoritmos y soluciones digitales</p>
        </div>

        <div className="card">
          <h3>Tecnología</h3>
          <p>Herramientas actuales como React y más</p>
        </div>

      </div>
    </div>
  )
}

export default Home