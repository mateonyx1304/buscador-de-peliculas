const FAVORITES_KEY = "favorites";

export function getFavorites() {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
}

export function addFavorite(movie) {
    const favorites = getFavorites();
    if (!favorites.some(fav => fav.id === movie.id)) {
        favorites.push(movie);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
}

export function removeFavorite(movieId) {
    let favorites = getFavorites();
    favorites = favorites.filter(fav => fav.id !== movieId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(movieId) {
    const favorites = getFavorites();
    return favorites.some(fav => fav.id === movieId);
}