//SE IMPORTA EL CONTENEDOR PRINCIPAL DESDE DOM.JS PARA LIMPIARLO ANTES DE CARGAR NUEVAS PELÍCULAS
import { movieContainer } from './dom.js';

import { isFavorite } from './storage.js';


//SE EXPORTA LA FUNCION QUE MUESTRA LAS PELICULAS EN PANTALLA
export function mostrarPeliculas(peliculas) {
    movieContainer.innerHTML = '';

    //SE VALIDA SI LA BUSQUEDA NO ARROJÓ RESULTADOS
    if (!peliculas || peliculas.length === 0){
        movieContainer.innerHTML = `<p class="mensaje-vacio">No se encontraron resultados para la búsqueda.</p>`;
        return;
    }

    //SE RECORRE EL ARRAY DE PELICULAS Y SE CREA UN ELEMENTO HTML PARA CADA UNA
    peliculas.forEach((movie) =>{
        const esFavorita = isFavorite(movie.id);
        const card = document.createElement('article');
        card.classList.add('movie-card');

        card.innerHTML= `
            <img src="${movie.poster}" alt="Póster de ${movie.title}" loading="lazy">
            <div class='movie-info'>
                <h2>${movie.title}</h2>
                <div class="movie-meta">
                    <span class="movie-year">${movie.anio}</span>
                    <span class="movie-rating">${movie.rating} ⭐</span>
                </div>
                <p class="movie-overview">${movie.sinopsis}</p>
                <button
                    type = "button"
                    class = "fav-btn ${isFavorite(movie.id) ? 'is-favorite' : ''}"
                    data-id="${movie.id}"
                    data-title="${encodeURIComponent(movie.title)}"
                    data-anio="${encodeURIComponent(movie.anio)}"
                    data-rating="${encodeURIComponent(movie.rating)}"
                    data-sinopsis="${encodeURIComponent(movie.sinopsis)}"
                    data-poster="${encodeURIComponent(movie.poster)}"
                >
                    ${esFavorita ? '❤️En favoritos' : '🤍Favorito'}
                </button>
            </div>

        `;

        //SE AGREGA LA TARJETA DE PELICULA AL CONTENEDOR PRINCIPAL
        movieContainer.appendChild(card);
    });
}


