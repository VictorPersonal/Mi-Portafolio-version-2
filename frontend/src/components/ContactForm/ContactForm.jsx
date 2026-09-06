import { useState } from 'react';

function ContactForm() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [mensaje, setMensaje] = useState('');

    function handleSubmit(event){
        event.preventDefault();
        console.log('Nombre:', nombre)
    }

    
    return(
        <form className="contact-form">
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

            <button onClick={handleSubmit} type="submit">
                Enviar
            </button>

        </form>

    )

}

export default ContactForm;