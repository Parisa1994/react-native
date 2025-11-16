import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import Navigation from './src/navigation';
import useLoadResources from './src/hooks/useLoadResources';

export default function App() {
  const { isReady } = useLoadResources();

  if (!isReady) return null; //  اسکرین را داخل navigation مدیریت می‌کنیم

  return (
    <NavigationContainer>
      <Navigation />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

