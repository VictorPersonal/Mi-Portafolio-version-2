import "./Navbar.css";
{/* Se pasan parametros dentro de la función y luego en App.jsx se declaran las variables con los datos*/}
function Navbar({proyecto, descripcion}) {
    return (
        <nav className="navbar">
            <div>
                <h2>Mi Portafolio</h2>
                <h2>{proyecto}</h2>
                <p>{descripcion}</p>
            </div>

            <div className="navbar-links">
                <a href="/">Inicio</a>
                <a href="/about">Sobre mí</a>
                <a href="/projects">Proyectos</a>
                <a href="/experience">Experiencia</a>
                <a href="/contact">Contacto</a>
                <a href="/contact">Certificaciones</a>
            </div>
        </nav>
    );
}

export default Navbar;