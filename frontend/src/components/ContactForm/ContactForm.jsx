import { useState } from 'react';
function ContactForm() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [error, setError]=useState('')
    const nuevoMensaje ={
        nombre,
        email,
        mensaje
    }
    
    function handleSubmit(event){
        event.preventDefault();
        if (!nombre || !email || !mensaje){
            setError('Por favor, completa todos los campos del formulario.');            
            
            return;
        }
        console.log(nuevoMensaje);
        setNombre('');
        setEmail('');
        setMensaje('');
        setError('');
    }

    
    return(
        <>
            <form className="contact-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={nombre}
                    onChange={(event) => setNombre(event.target.value)} 
                />

                <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)} 
                />

                <textarea
                    placeholder="Escribe tu mensaje aquí..."
                    value={mensaje}
                    onChange={(event) => setMensaje(event.target.value)}
                />

                {error && <p>{error}</p>}

                <button type="submit">
                    Enviar
                </button>

            </form>
        </>
    )

}

export default ContactForm;