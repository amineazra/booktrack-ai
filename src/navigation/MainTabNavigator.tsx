import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { HomeScreen } from '@/features/home/HomeScreen';
import { LibraryScreen } from '@/features/library/LibraryScreen';
import { PlaceholderScreen } from '@/features/common/PlaceholderScreen';
import { colors, sizes, typography } from '@/lib/theme';

export type MainTabParamList = {
  Home: undefined;
  Library: undefined;
  Stats: undefined;
  Discover: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconKey =
  | 'tabs.homeIcon'
  | 'tabs.libraryIcon'
  | 'tabs.statsIcon'
  | 'tabs.discoverIcon'
  | 'tabs.profileIcon';

function TabIcon({ iconKey, color }: { iconKey: TabIconKey; color: string }) {
  const { t } = useTranslation();

  return <Text style={[styles.icon, { color }]}>{t(iconKey)}</Text>;
}

function StatsPlaceholderScreen() {
  return (
    <PlaceholderScreen
      titleKey="placeholders.statsTitle"
      messageKey="placeholders.statsMessage"
    />
  );
}

function DiscoverPlaceholderScreen() {
  return (
    <PlaceholderScreen
      titleKey="placeholders.discoverTitle"
      messageKey="placeholders.discoverMessage"
    />
  );
}

function ProfilePlaceholderScreen() {
  return (
    <PlaceholderScreen
      titleKey="placeholders.profileTitle"
      messageKey="placeholders.profileMessage"
    />
  );
}

export function MainTabNavigator() {
  const { t, i18n } = useTranslation();

  return (
    <Tab.Navigator
      key={i18n.language}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: sizes.tabBarHeight,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: typography.size.xs,
          fontWeight: typography.weight.medium,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: t('tabs.home'),
          tabBarIcon: ({ color }) => <TabIcon iconKey="tabs.homeIcon" color={color} />,
        }}
      />
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{
          tabBarLabel: t('tabs.library'),
          tabBarIcon: ({ color }) => <TabIcon iconKey="tabs.libraryIcon" color={color} />,
        }}
      />
      <Tab.Screen
        name="Stats"
        component={StatsPlaceholderScreen}
        options={{
          tabBarLabel: t('tabs.stats'),
          tabBarIcon: ({ color }) => <TabIcon iconKey="tabs.statsIcon" color={color} />,
        }}
      />
      <Tab.Screen
        name="Discover"
        component={DiscoverPlaceholderScreen}
        options={{
          tabBarLabel: t('tabs.discover'),
          tabBarIcon: ({ color }) => <TabIcon iconKey="tabs.discoverIcon" color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfilePlaceholderScreen}
        options={{
          tabBarLabel: t('tabs.profile'),
          tabBarIcon: ({ color }) => <TabIcon iconKey="tabs.profileIcon" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontSize: typography.size.lg,
  },
});
