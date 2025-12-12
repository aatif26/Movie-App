import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';

import { Movie } from './src/models/MovieModel';
import MovieListItem from './src/components/MovieListItem';
import { MovieService } from './src/services/MovieService';

const INITIAL_PAGE = 1;
const HEADER_COLOR = '#E9A60C'; // IMDB-like yellow for emphasis

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(INITIAL_PAGE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // --- Data Fetching Logic ---
  const fetchMovies = async (page: number) => {
    // Set the appropriate loading state
    if (page === INITIAL_PAGE) {
        setIsLoadingInitial(true);
    } else {
        setIsLoadingMore(true);
    }

    try {
      const data = await MovieService.getPopularMovies(page);

      if (data) {
        // Concatenate new results with existing movies
        setMovies((prevMovies) => (page === INITIAL_PAGE ? data.results : [...prevMovies, ...data.results]));
        setTotalPages(data.total_pages);
        setError(null);
      } else {
         // Handle case where API returns null (e.g., on a network error caught by the service)
         throw new Error("API call failed to return data.");
      }
    } catch (e) {
      console.error("Error during movie fetch:", e);
      setError("Failed to fetch movies. Please check your network or API key in MovieService.ts.");
    } finally {
      setIsLoadingInitial(false);
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    // Load the first page when the component mounts
    fetchMovies(INITIAL_PAGE);
  }, []);

  // --- Pagination Logic ---

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;

    // Prevent loading if:
    // 1. We are already loading more data
    // 2. We have reached the last available page
    if (isLoadingMore || nextPage > totalPages) {
      return;
    }

    setCurrentPage(nextPage);
    fetchMovies(nextPage);
  };

  // --- Rendering Helpers ---

  // Renders a loading indicator at the bottom of the list during subsequent page fetches
  const renderFooter = () => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={HEADER_COLOR} />
        <Text style={styles.loadingMoreText}>Loading page {currentPage + 1}...</Text>
      </View>
    );
  };

  // --- Main Render Conditions ---

  if (isLoadingInitial) {
    return (
      <View style={[styles.container, styles.center]}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <ActivityIndicator size="large" color={HEADER_COLOR} />
        <Text style={styles.loadingText}>Loading popular movies...</Text>
      </View>
    );
  }

  if (error && movies.length === 0) {
    // Show error if initial load failed and there are no movies
    return (
      <View style={[styles.container, styles.center]}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.errorTextDetail}>
          Ensure your API key is correct and you have an active internet connection.
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <Text style={styles.header}>
        🎬 Popular Movies (Page {currentPage} of {totalPages})
      </Text>
      <FlatList
        data={movies}
        // Using both ID and index as a key for safety since data might not have unique keys across reloads
        keyExtractor={(item, index) => `${item.id}-${index}`} 
        renderItem={({ item }) => <MovieListItem movie={item} />}
        contentContainerStyle={styles.listContent}

        // Pagination Props:
        onEndReached={handleLoadMore} 
        onEndReachedThreshold={0.5} 
        ListFooterComponent={renderFooter} 
      />
      {/* Show error notification if load more fails but data exists */}
      {error && movies.length > 0 && (
          <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>⚠️ {error}</Text>
          </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 3,
    borderBottomColor: HEADER_COLOR,
    color: '#1a1a1a',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
  },
  errorTextDetail: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    marginTop: 5,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  loaderContainer: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingMoreText: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
  },
  errorBanner: {
      backgroundColor: '#ffdddd',
      padding: 10,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      borderTopWidth: 1,
      borderColor: 'red',
  },
  errorBannerText: {
      color: '#cc0000',
      textAlign: 'center',
      fontWeight: '600',
  }
});