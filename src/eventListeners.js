import { searchInput } from './dom.js';
import { searchButton } from './dom.js';
import { searchMovie } from './api.js';
import { procesarPeliculas } from './movieService.js';
import { mostrarPeliculas } from './ui.js';
import { cargarPeliculas } from './app.js';
import { movieContainer } from './dom.js';
import {addFavorite, removeFavorite, isFavorite} from './storage.js';

async function ejecutarBusqueda(){
    const texto = searchInput.value.trim();
    if (texto ===''){
        cargarPeliculas();
        return;
    } try {
        const peliculas = await searchMovie(texto);
        const peliculasProcesadas = procesarPeliculas(peliculas);
        mostrarPeliculas(peliculasProcesadas);
    } catch (error) {
        console.error('Error al buscar películas:', error);
    }
}

export { ejecutarBusqueda };

export function inicializarEventos() {
    searchButton.addEventListener('click', ejecutarBusqueda);

    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            ejecutarBusqueda();
        }
    });
   movieContainer.addEventListener('click', (event) => {
        const btn = event.target.closest('.fav-btn');
        if (!btn) return;

        const movieId = parseInt(btn.dataset.id, 10);

        if (isFavorite(movieId)) {
            removeFavorite(movieId);
            btn.classList.remove('is-favorite');
            btn.textContent = '🤍 Favorito';
        } else {
            const movie = {
                id: movieId,
                title: decodeURIComponent(btn.dataset.title),
                anio: decodeURIComponent(btn.dataset.anio),
                rating: decodeURIComponent(btn.dataset.rating),
                sinopsis: decodeURIComponent(btn.dataset.sinopsis),
                poster: decodeURIComponent(btn.dataset.poster)
            };
            addFavorite(movie);
            btn.classList.add('is-favorite');
            btn.textContent = '❤️ En favoritos';
        }
    });
}