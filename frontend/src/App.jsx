import Navbar from "./components/Navbar/Navbar";
import ProjectCard from "./components/ProjectCard/ProjectCard";
import Counter from "./components/Counter/counter";

function App() {
    return (
        <>
            <Navbar
                logo="Victor Oficial"
                profesion="Desarrollador Web Full Stack"
            />

            <ProjectCard
                title="Mi primer proyecto"
                description="Este es mi primer proyecto de desarrollo web"
                tecnology={["React", "Node.js", "Supabase", "Python"]}
            />

            <Counter
                />
            <main>
                <h1>Mi portafolio profesional</h1>

            </main>
        </>
    );
}

export default App;