import "./Navbar.css";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
{/* Nav recibe el prop "logo", enviado desde App.jsx*/}
function Navbar({logo, profesion}) {
    const [menuAbierto, setMenuAbierto]= useState(false);
    function toggleMenu() {
        setMenuAbierto(!menuAbierto);
    }
    return (
        <nav className="navbar">
            <div>
                <h2>{logo}</h2>
                <p>{profesion}</p>
            </div>
            <button 
                className="menu-button"
                onClick={toggleMenu}
            >
                {menuAbierto ? "X": "☰"}
            </button>
            
            {/*Cuando menuAbierto es true, se agrega la clase active CSS*/}
            <div className={`navbar-links ${menuAbierto ? "active" : ""}`}> {/*Condicion ? Valor si la condición es verdadera : Valor si la condición es falsa*/}
                
                <Link to="/">Inicio</Link>
                <Link to="/proyectos">Proyectos</Link>
                <Link to="/contacto">Contacto</Link>
                <Link to="/acerca-de">Sobre mí</Link>
                <Link to="/certificaciones">Certificaciones</Link>
                <Link to="/experiencia">Experiencia</Link>
                <Link to="/home">Home</Link>
            </div>
        </nav>
                
    );
}

export default Navbar;

