export type RootStackParamList = {
  List: undefined; // The list screen takes no params
  Details: { movieId: number; movieTitle: string };
  PersonDetail: { personId: number; personName: string };
};