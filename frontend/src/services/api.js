// 1. Leer la URL base desde el .env
const API_URL = import.meta.env.VITE_API_URL;            

// 2. Función genérica: sirve para cualquier endpoint
//Con esta funcion asincrona 
async function request(path, options = {}) { 
  const res = await fetch(`${API_URL}/api${path}`);  //Con await se pausa la ejecución de la función hasta que se resuelva la promesa que esta esperando o sea rechazada
  if (!res.ok) {                    
    throw new Error(`Error ${res.status}`);
  }
  return res.json;                    
}

// 3. Una función por endpoint
export const getProyectos = () => request("/proyectos");
export const getExperiencias = () => request("/experiencias");
export const getCertificaciones = () => request("/certificaciones");