import { useState } from "react";
import { usePerfil } from '../context/PerfilContext'

export default function BotonRollPersonaje() {

    const {actualizarPerfil} = usePerfil();

    const[cargando, setCargando] = useState(false);

    const buscarPersonajeAleatorio = async () => {
        setCargando(true);

        const totalPersonajes = 826;
        const idAleatorio = Math.floor(Math.random()*totalPersonajes) + 1;

        try{
            const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);
        
            if(!respuesta.ok){
                throw new Error('Error en la petición');
            }

            const datosPersonaje = await respuesta.json();

            actualizarPerfil({
                name: datosPersonaje.name,
                imageUrl: datosPersonaje.image

            });

        } catch (error) {
            console.error("Error al consultar la API", error);
            alert("Error al consumir la API")
        } finally {
            setCargando(false);
        }
    };

    return (
        <button onClick={buscarPersonajeAleatorio} disabled={cargando}>
            {cargando ? 'Buscando...' : 'Rol Personaje'}
        </button>
    )

}