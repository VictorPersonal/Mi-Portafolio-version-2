import Navbar from "./components/Navbar/Navbar";

function App() {
    return (
        <>
            <Navbar
                proyecto="Dulce Hogar"
                descripcion="Hola mundo"
            />

            <Navbar
                proyecto="Portafolio"
                descripcion="Hello World"

            />
            <main>
                <h1>Mi portafolio profesional</h1>

            </main>
        </>
    );
}

export default App;