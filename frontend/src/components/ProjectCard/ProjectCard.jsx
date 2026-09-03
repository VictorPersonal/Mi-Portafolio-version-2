{/* Nav recibe el prop "logo", enviado desde App.jsx*/}
function ProjectCard({title, description, tecnology}) {
    return (
        <nav className="navbar">
            <div>
                <h2>{title}</h2>
                <p>{description}</p>
                <p>{tecnology}</p>
            </div>
        </nav>
    );
}

export default ProjectCard;