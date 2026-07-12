import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BookDetailScreen } from '@/features/book/BookDetailScreen';
import { AddBookScreen } from '@/features/book/AddBookScreen';
import { MainTabNavigator } from '@/navigation/MainTabNavigator';
import type { MainStackParamList } from '@/navigation/types';
import { colors } from '@/lib/theme';

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="BookDetail" component={BookDetailScreen} />
      <Stack.Screen name="AddBook" component={AddBookScreen} />
    </Stack.Navigator>
  );
}
