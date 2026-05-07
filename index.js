import { registerRootComponent } from 'expo';
import { ExpoRoot } from 'expo-router';

// Este archivo fuerza a Expo Router a reconocer la carpeta 'app'
export function App() {
  const ctx = require.context('./app');
  return <ExpoRoot context={ctx} />;
}

registerRootComponent(App);