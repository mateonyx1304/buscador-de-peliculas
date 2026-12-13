import {movieWeek} from './api.js';
import {procesarPeliculas} from './movieService.js';
import {mostrarPeliculas} from './ui.js';
import {inicializarEventos} from './eventListeners.js';


//SE CREA UNA FUNCION ASINCRONA PARA CARGAR LAS PELICULAS EN TENDENCIA AL INICIAR LA APLICACION
export async function cargarPeliculas() {
    try {
        const peliculas = await movieWeek();
        const peliculasProcesadas = procesarPeliculas(peliculas);
        mostrarPeliculas(peliculasProcesadas);
    } catch (error) {
        console.error(error);
        alert(`Error al cargar las películas en tendencia.`);
    }
}   

//PUNTO DE ENTRADA AL CARGAR LA PÁGINA 
function iniciarApp(){
    cargarPeliculas();
    inicializarEventos();
}

document.addEventListener('DOMContentLoaded', iniciarApp);