  // src/styles/ThemeProvider.tsx

  import React, { createContext, useContext, useMemo } from 'react';
  import { useColorScheme } from 'react-native';
  import { lightTheme, darkTheme, AppTheme } from './theme';

  type ThemeContextValue = AppTheme;
  const ThemeContext = createContext<ThemeContextValue>(lightTheme);

  export const useAppTheme = () => useContext(ThemeContext);

  type Props = {
    children: React.ReactNode;
  };

  export const AppThemeProvider: React.FC<Props> = ({ children }) => {
    const scheme = useColorScheme(); // 'light' | 'dark' | null

    const value = useMemo<AppTheme>(
      () => (scheme === 'dark' ? darkTheme : lightTheme),
      [scheme],
    );

    return (
      <ThemeContext.Provider value={value}>
        {children}
      </ThemeContext.Provider>
    );
  };
