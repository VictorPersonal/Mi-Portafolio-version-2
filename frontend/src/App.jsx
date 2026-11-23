import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Counter from "./components/Counter/counter";
import ContactForm from "./components/ContactForm/ContactForm";
import Project from "./pages/Projects";
import About from "./pages/About";
import Certifications from "./pages/Certifications";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";


function App() {

    return (
        <>
            <Navbar
                logo="Victor Oficial"
                profesion="Desarrollador Web Full Stack"
            />
            <Routes>
                <Route path="/" element={
                    <>
                    <Counter/>
                        <main>
                            <h1>Mi portafolio profesional</h1>
                            

                        </main>
                    </>
                } />
                <Route path="/contacto" element={<ContactForm />} />
                <Route path="/proyectos" element={<Project />} />
                <Route path="/acerca-de" element={<About />} />
                <Route path="/certificaciones" element={<Certifications />} />
                <Route path="/experiencia" element={<Experience />} />
                <Route path="/*" element={<NotFound />} />
                <Route path="/home" element={<Home />} />
                
            </Routes>
        </>
        
    );
}

export default App;