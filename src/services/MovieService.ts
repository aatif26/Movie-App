import { MovieCredits, MovieDetail, MovieListResponse, PersonDetail } from '../models/MovieModel';

import axios from 'axios';

const API_KEY = 'YOUR_TMDB_API_KEY'; // <-- REPLACE THIS
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Define the available categories
export type MovieCategory = 'popular' | 'now_playing' | 'upcoming' | 'top_rated';

export const MovieService = {
  /**
   * Fetches the popular movies for a specific page number.
   * @param page The page number to fetch (defaults to 1).
   */
  getPopularMovies: async (
    page: number = 1,
  ): Promise<MovieListResponse | null> => {
    try {
      const response = await axios.get<MovieListResponse>(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`, // <-- Use the page parameter
      );
      // Return the entire response object, as we need the total_pages and current page number
      return response.data;
    } catch (error) {
      console.error(`Error fetching popular movies for page ${page}:`, error);
      return null;
    }
  },

  getMoviesByCategory: async (
    category: MovieCategory, // <-- New parameter
    page: number = 1
  ): Promise<MovieListResponse | null> => {
    try {
      const response = await axios.get<MovieListResponse>(
        // Use the category in the endpoint URL
        `${BASE_URL}/movie/${category}?api_key=${API_KEY}&page=${page}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${category} movies for page ${page}:`, error);
      return null;
    }
  },

  getPosterUrl: (path: string): string => {
    return `${IMAGE_BASE_URL}${path}`;
  },

  getMovieDetails: async (id: number): Promise<MovieDetail | null> => {
    try {
      const response = await axios.get<MovieDetail>(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching movie details for ID ${id}:`, error);
      return null;
    }
  },
   getMovieCredits: async (id: number): Promise<MovieCredits | null> => {
    try {
      const response = await axios.get<MovieCredits>(
        `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`,
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching movie credits for ID ${id}:`, error);
      return null;
    }
  },

  getPersonDetails: async (id: number): Promise<PersonDetail | null> => {
    try {
      const response = await axios.get<PersonDetail>(
        `${BASE_URL}/person/${id}?api_key=${API_KEY}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching person details for ID ${id}:`, error);
      return null;
    }
  },
};
