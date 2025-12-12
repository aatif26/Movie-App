export type RootStackParamList = {
  // New entry point
  InitialLoading: undefined; 
  // Existing screens
  List: undefined; 
  Details: { movieId: number; movieTitle: string };
  PersonDetail: { personId: number; personName: string }; 
};