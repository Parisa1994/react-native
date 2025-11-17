
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from './../../styles/ThemeProvider';

type Props = {
  children: React.ReactNode;
};

const AuthLayout: React.FC<Props> = ({ children }) => {
  const { colors, layout } = useAppTheme();

  return (
    <SafeAreaView
      style={[
        styles.root,
        { backgroundColor: colors.background },
      ]}
    >
      <View
        style={[
          styles.container,
          { maxWidth: layout.maxWidth },
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',   
    justifyContent: 'center', 
  },
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
});

export default AuthLayout;
