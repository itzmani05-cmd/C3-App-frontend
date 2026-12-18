import Constants from 'expo-constants';

// One place for the backend address. app.json ("extra.API_URL") is the single source of truth for builds; set
// EXPO_PUBLIC_API_URL (for example in .env or an EAS profile) to point a build at a staging server without editing code.
const FALLBACK_API_URL = 'https://c3-app-backend-3.onrender.com';

const configured = process.env.EXPO_PUBLIC_API_URL || Constants.expoConfig?.extra?.API_URL || FALLBACK_API_URL;

export const API_BASE_URL = String(configured).replace(/\/+$/, '');
