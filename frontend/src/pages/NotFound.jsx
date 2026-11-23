
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main>
            <h1>404 - Página no encontrada</h1>

            <p>
                Lo sentimos, la página que buscas
                no existe o no está disponible.
            </p>

            <Link to="/">
                Volver al inicio
            </Link>
        </main>
    );
}

export default NotFound;
