// src/screens/MovieListScreen.tsx

import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { MovieCategory, MovieService } from '../services/MovieService';
import React, { useEffect, useState } from 'react';

// Import types and service functions
import { Movie } from '../models/MovieModel';
import MovieListItem from '../components/MovieListItem';

const INITIAL_PAGE = 1;
const HEADER_COLOR = '#E9A60C'; // IMDB-like yellow for emphasis

// Define the available categories for the UI
const CATEGORIES: { key: MovieCategory; name: string }[] = [
  { key: 'popular', name: 'Popular' },
  { key: 'now_playing', name: 'Now Playing' },
  { key: 'upcoming', name: 'Upcoming' },
  { key: 'top_rated', name: 'Top Rated' },
];

export default function MovieListScreen() {
  // --- State Variables ---
  const [currentCategory, setCurrentCategory] = useState<MovieCategory>('popular'); // Tracks the active tab
  const [movies, setMovies] = useState<Movie[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(INITIAL_PAGE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // --- Data Fetching Logic (remains unchanged) ---

  const fetchMovies = async (page: number) => {
    // Set the appropriate loading state
    if (page === INITIAL_PAGE) {
        setIsLoadingInitial(true);
    } else {
        setIsLoadingMore(true);
    }

    try {
      // Use the category in the service call
      const data = await MovieService.getMoviesByCategory(currentCategory, page); 

      if (data) {
        // Concatenate new results with existing movies only if loading a subsequent page
        setMovies((prevMovies) => (page === INITIAL_PAGE ? data.results : [...prevMovies, ...data.results]));
        setTotalPages(data.total_pages);
        setError(null);
      } else {
         throw new Error(`API call failed for ${currentCategory}.`);
      }
    } catch (e) {
      console.error(`Error during ${currentCategory} movie fetch:`, e);
      setError(`Failed to fetch ${currentCategory} movies. Check network/API key.`);
    } finally {
      setIsLoadingInitial(false);
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    // Reset state and load the first page whenever the category changes
    setMovies([]);
    setCurrentPage(INITIAL_PAGE);
    setTotalPages(0);
    // Fetch the movies for the new category
    fetchMovies(INITIAL_PAGE);
  }, [currentCategory]); // Dependency on currentCategory

  // NOTE: You would typically add the useNavigation().setOptions hook here 
  // to dynamically change the header title as discussed previously.

  // --- Pagination Logic (remains unchanged) ---

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;

    // Prevent loading if we are already loading or have reached the end
    if (isLoadingMore || nextPage > totalPages) {
      return;
    }

    setCurrentPage(nextPage);
    fetchMovies(nextPage);
  };

  // --- Rendering Helpers (remains unchanged) ---

  // Renders the horizontal category tabs
  const renderCategoryTabs = () => (
    <View style={styles.tabContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsScrollView}
      >
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.tab,
              currentCategory === category.key && styles.tabActive,
            ]}
            onPress={() => {
              // Only change category if a different tab is pressed
              if (currentCategory !== category.key) {
                setCurrentCategory(category.key);
              }
            }}
          >
            <Text
              style={[
                styles.tabText,
                currentCategory === category.key && styles.tabTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  // Renders a loading indicator at the bottom of the list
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
      <SafeAreaView style={[styles.container, styles.center]}> 
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <ActivityIndicator size="large" color={HEADER_COLOR} />
        <Text style={styles.loadingText}>Loading {CATEGORIES.find(c => c.key === currentCategory)?.name} movies...</Text>
      </SafeAreaView>
    );
  }

  if (error && movies.length === 0) {
    // Show error if initial load failed and there are no movies
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.errorTextDetail}>
          Check your API key or network connection.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* RENDER CATEGORY TABS */}
      {renderCategoryTabs()} 

      

      <FlatList
        data={movies}
        // Key includes category to ensure FlatList fully re-renders when category changes
        keyExtractor={(item, index) => `${item.id}-${currentCategory}-${index}`} 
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
  // --- Category Tabs Styles ---
  tabContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tabsScrollView: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  tabActive: {
    backgroundColor: HEADER_COLOR, // Gold background when active
    borderColor: HEADER_COLOR,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  tabTextActive: {
    color: '#fff', // White text when active
  },
  // --- Page Counter ---
  pageCounterContainer: {
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  pageCounterText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666',
  },
  // --- List & Loading Styles ---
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
      zIndex: 10,
  },
  errorBannerText: {
      color: '#cc0000',
      textAlign: 'center',
      fontWeight: '600',
  }
});