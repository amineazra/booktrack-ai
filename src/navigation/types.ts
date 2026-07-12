export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  Main: undefined;
};

export type MainStackParamList = {
  MainTabs:
    | {
        screen?: keyof MainTabParamList;
        params?: MainTabParamList[keyof MainTabParamList];
      }
    | undefined;
  BookDetail: { bookId: string };
  AddBook: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Library: { showAddSuccess?: boolean } | undefined;
  Stats: undefined;
  Discover: undefined;
  Profile: undefined;
};
