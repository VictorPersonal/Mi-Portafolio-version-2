import "./Navbar.css";
import { useState } from "react";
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

