import React from "react";
import { SafeAreaView, View } from 'react-native';
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, LinkingOptions  } from "@react-navigation/native";
import Navigation from "./src/navigation";
import useLoadResources from "./src/hooks/useLoadResources";
import { AppThemeProvider, useAppTheme  } from "./src/styles/ThemeProvider";
import { RootStackParamList } from './src/types/navigation';

export default function App() {
    const { colors, layout } = useAppTheme();

  const { isReady } = useLoadResources();

  if (!isReady) return null;

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [
    'http://localhost:8081', 
    'myapp://'                
  ],
  config: {
    screens: {
      Launch: '',             
      Login: 'loginScreen',   
      Home: 'homeScreen',      
    },
  },
};

  return (
    <AppThemeProvider >
      <NavigationContainer linking={linking} >
        <Navigation />
        <StatusBar style="auto" />
      </NavigationContainer>
    </AppThemeProvider>
  );
}
