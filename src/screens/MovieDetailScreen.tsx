import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { CastMember, MovieDetail } from '../models/MovieModel'; // <-- Import CastMember
import React, { useEffect, useState } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';

import CastItem from '../components/CastItem'; // <-- Import the new component
import { MovieService } from '../services/MovieService';
import { RootStackParamList } from '../navigation/types';

type MovieDetailScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

const MovieDetailScreen: React.FC = () => {
  const route = useRoute<MovieDetailScreenRouteProp>();
  const { movieId } = route.params;

  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [cast, setCast] = useState<CastMember[]>([]); // <-- New state for cast
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetailsAndCredits = async () => { // <-- Combined fetch function
      try {
        // 1. Fetch Details
        const detailPromise = MovieService.getMovieDetails(movieId);
        // 2. Fetch Credits (Cast)
        const creditsPromise = MovieService.getMovieCredits(movieId);

        const [details, credits] = await Promise.all([detailPromise, creditsPromise]);

        if (details) {
          setMovie(details);
          console.log('DETAILS: '+JSON.stringify(details))
        } else {
          setError('Could not load movie details.');
        }

        if (credits?.cast) {
          // Sort by order to show main cast first
          const mainCast = credits.cast.sort((a, b) => a.order - b.order).slice(0, 15);
          setCast(mainCast);
        }

      } catch (e) {
        setError('Error fetching data from API.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetailsAndCredits();
  }, [movieId]);

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#E9A60C" />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>{error || 'Movie not found.'}</Text>
      </View>
    );
  }

  const posterUrl = MovieService.getPosterUrl(movie.poster_path);
  const genreList = movie.genres.map(g => g.name).join(', ');

  return (
    <ScrollView style={styles.container}>
      <Image 
        style={styles.poster} 
        source={{ uri: posterUrl }} 
      />
      <View style={styles.infoContainer}>
        {/* --- Header Details --- */}
        <Text style={styles.title}>{movie.title}</Text>
        {movie.tagline ? <Text style={styles.tagline}>{movie.tagline}</Text> : null}
        
        <View style={styles.statsRow}>
          <Text style={styles.statItem}>⭐ {movie.vote_average.toFixed(1)} / 10</Text>
          {movie.runtime ? <Text style={styles.statItem}>⏱️ {movie.runtime} min</Text> : null}
        </View>

        {/* --- Cast List (NEW SECTION) --- */}
        {cast.length > 0 && (
          <View style={styles.castSection}>
            <Text style={styles.heading}>Top Cast</Text>
            <FlatList
              data={cast}
              keyExtractor={(item) => String(item.id) + item.character} // Combine key for uniqueness
              renderItem={({ item }) => <CastItem member={item} />}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.castListContainer}
            />
          </View>
        )}
        
        {/* --- Overview --- */}
        <Text style={styles.heading}>Overview</Text>
        <Text style={styles.overview}>{movie.overview}</Text>
        
        {/* --- Genres & Release --- */}
        <Text style={styles.heading}>Genres</Text>
        <Text style={styles.genres}>{genreList || 'N/A'}</Text>

        <Text style={styles.heading}>Release Date</Text>
        <Text style={styles.release}>{movie.release_date}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  poster: { width: '100%', height: 450, resizeMode: 'cover' },
  infoContainer: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 5 },
  tagline: { fontSize: 16, fontStyle: 'italic', color: '#666', marginBottom: 15 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 10 },
  statItem: { fontSize: 18, fontWeight: '700', color: '#333' },
  heading: { fontSize: 18, fontWeight: 'bold', marginTop: 10, marginBottom: 5, color: '#E9A60C' },
  overview: { fontSize: 16, lineHeight: 24, color: '#333', marginBottom: 10 },
  genres: { fontSize: 16, color: '#555' },
  release: { fontSize: 16, color: '#555' },
  errorText: { fontSize: 18, color: 'red' },
  
  // New styles for Cast Section
  castSection: {
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  castListContainer: {
    paddingRight: 10, // Adds padding to the end of the horizontal list
  }
});

export default MovieDetailScreen;