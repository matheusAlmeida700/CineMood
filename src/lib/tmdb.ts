export interface TMDBMovieResult {
  poster_path: string | null;
  title: string;
  release_date: string;
  genre_ids: number[];
  overview: string;
  vote_average: number;
}

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export const fetchMoviePoster = async (title: string): Promise<string> => {
  const key = import.meta.env.VITE_TMDB_API_KEY;
  if (!key) return "";

  try {
    const query = encodeURIComponent(title);
    const res = await fetch(
      `${TMDB_BASE}/search/movie?api_key=${key}&query=${query}&language=pt-BR`
    );
    const data = await res.json();
    const movie: TMDBMovieResult = data.results?.[0];
    if (movie && movie.poster_path) return TMDB_IMAGE_BASE + movie.poster_path;
  } catch (e) {
    console.warn("Erro ao buscar TMDB:", e);
  }
  return "";
};

export const fetchMoviePosterPath = async (
  title: string
): Promise<string | null> => {
  const key = import.meta.env.VITE_TMDB_API_KEY;
  if (!key || !title) return null;

  try {
    const q = encodeURIComponent(title);
    const res = await fetch(
      `${TMDB_BASE}/search/movie?api_key=${key}&query=${q}&language=pt-BR`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const movie = data.results?.[0];
    return movie?.poster_path ?? null;
  } catch (e) {
    console.warn("fetchMoviePosterPath error", e);
    return null;
  }
};
