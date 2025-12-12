import { MovieListResponse } from '../models/MovieModel';
import axios from 'axios';

const API_KEY = '485f5578cd07cdade5c477c4befdd326'; // <-- REPLACE THIS
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export const MovieService = {
 /**
   * Fetches the popular movies for a specific page number.
   * @param page The page number to fetch (defaults to 1).
   */
  getPopularMovies: async (page: number = 1): Promise<MovieListResponse | null> => {
    try {
      const response = await axios.get<MovieListResponse>(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}` // <-- Use the page parameter
      );
      // Return the entire response object, as we need the total_pages and current page number
      return response.data;
    } catch (error) {
      console.error(`Error fetching popular movies for page ${page}:`, error);
      return null;
    }
  },

  

  getPosterUrl: (path: string): string => {
    return `${IMAGE_BASE_URL}${path}`;
  },
};
