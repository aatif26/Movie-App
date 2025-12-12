// src/navigation/types.ts

// Define the type mapping for the stack navigator's screens
export type RootStackParamList = {
  List: undefined; // The list screen takes no params
  Details: { movieId: number; movieTitle: string }; // The details screen requires an ID and a title
};