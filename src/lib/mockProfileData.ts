export const MOCK_PROFILE_USER = {
  name: 'A.',
  email: 'reader@example.com',
  memberSinceYear: 2024,
};

export const PROFILE_SETTINGS_KEYS = [
  'notifications',
  'export',
  'about',
] as const;

export type ProfileSettingsKey = (typeof PROFILE_SETTINGS_KEYS)[number];
