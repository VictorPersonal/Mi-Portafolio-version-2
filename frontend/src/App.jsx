import Navbar from "./components/Navbar/Navbar";
import ProjectCard from "./components/ProjectCard/ProjectCard";
import Counter from "./components/Counter/counter";
import ContactForm from "./components/ContactForm/ContactForm";

function App() {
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
        <>
            <Navbar
                logo="Victor Oficial"
                profesion="Desarrollador Web Full Stack"
            />

            <Counter
                />
            <main>
                <h1>Mi portafolio profesional</h1>
                <section>
                    <h2>Mis Proyectos</h2>
                    {/*Aquí van los proyectcards*/}
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            tecnology={project.tecnology}
                        />
                    ))}
                </section>
                <section>
                    <h2>Contacto</h2>
                    <ContactForm />
                </section>
            </main>
        </>

        
    );
}

export default App;