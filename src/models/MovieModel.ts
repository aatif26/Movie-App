
export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  release_date: string;
  vote_average: number;
}

export interface MovieListResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface Genre {
  id: number;
  name: string;
}

/**
 * Defines the structure for a detailed Movie object.
 */
export interface MovieDetail extends Movie {
  runtime: number | null; // e.g., 120 minutes
  genres: Genre[];
  tagline: string;
}