{/* Nav recibe el prop "logo", enviado desde App.jsx*/}
function ProjectCard({titulo, descripcion, nombre}) {
    return (
        <nav className="navbar">
            <div>
                <h2>{titulo}</h2>
                <p>{descripcion}</p>
                <p>{nombre}</p>
            </div>
        </nav>
    );
}

export default ProjectCard;