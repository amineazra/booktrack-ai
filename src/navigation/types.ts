export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  Main: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  BookDetail: { bookId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Library: undefined;
  Stats: undefined;
  Discover: undefined;
  Profile: undefined;
};
