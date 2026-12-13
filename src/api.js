const API_KEY = "45df50c7e3e9fcf240419408a16cfd30";
const BASE_URL ="https://api.themoviedb.org/3";


// OBTENER PELÍCULAS EN TENDENCIA DE LA SEMANA
export async function movieWeek() {
    const url= `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=es-ES`;

    const response = await fetch(url);
    if (!response.ok){
        throw new Error(`No se pudieron cargar las películas en tendencia.`);
    }

    const data = await response.json();
    return data.results;
}


// BUSCAR PELÍCULAS POR NOMBRE
export async function searchMovie(query) {
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(query)}`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Error al buscar la película.`);
    }

    const data = await response.json();
    return data.results;
}
