const IMAGE_BASE_URL = `https://image.tmdb.org/t/p/w500`;
const FULLBACK_POSTER = `https://via.placeholder.com/500x750?text=No+Image`;

export function procesarPeliculas(peliculas) {
    return peliculas.map((movie) => {
        return {
        id: movie.id,
        title: movie.title,
        anio: movie.release_date ? movie.release_date.split('-')[0] : `Sin fecha disponible.`,
        rating: movie.vote_average ? movie.vote_average.toFixed(1) : `N/A`,
        sinopsis: movie.overview || `No hay sinopsis disponible para esta película.`,
        poster: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : FULLBACK_POSTER,
        };
    });
}