import ProjectCard from "../components/ProjectCard/ProjectCard";

function Projects() {

    // Aquí trasladas el arreglo projects.
    const projects = [
    {
        id: 1,
        title: "Tienda Online",
        description: "Aplicación web para gestionar productos.",
        tecnology: "React"
    },
    {
        id: 2,
        title: "Sistema de Reservas",
        description: "Sistema para administrar reservas.",
        tecnology: "Python"
    },
    {
        id: 3,
        title: "Portafolio Personal",
        description: "Mi portafolio profesional.",
        tecnology: "React + FastAPI"
    }
    ];

    return (
        <main>
            <h1>Mis proyectos</h1>

            <section>
                {/* Aquí trasladarás el map() */}
                {projects.map((project) => (
                                    <ProjectCard
                                        key={project.id}
                                        title={project.title}
                                        description={project.description}
                                        tecnology={project.tecnology}
                                    />
                                ))}

            </section>
        </main>
    );
}

export default Projects;