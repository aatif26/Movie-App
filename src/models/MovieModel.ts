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

export interface CastMember {
  id: number;
  name: string; // The actor's name
  character: string; // The character they played
  profile_path: string | null; // Used to build the image URL
  order: number; // Used for sorting
}

/**
 * Defines the structure for the Movie Credits API response.
 */
export interface MovieCredits {
  id: number;
  cast: CastMember[];
  crew: any[]; // We'll focus only on 'cast' for this request
}

/**
 * Defines the structure for a detailed Person (Actor/Crew) object.
 */
export interface PersonDetail {
  id: number;
  name: string;
  birthday: string | null;
  deathday: string | null;
  biography: string;
  place_of_birth: string | null;
  profile_path: string | null;
  popularity: number;
}
