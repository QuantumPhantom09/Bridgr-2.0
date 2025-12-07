import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { LogBox } from 'react-native';

LogBox.ignoreLogs(['Setting a timer']); // ignore noise

// Set API_URL globally for simplicity; in production use expo-constants or env vars
global.API_URL = (process?.env?.API_URL) || 'http://localhost:4000';

export default function App() {
  return <AppNavigator />;
}
