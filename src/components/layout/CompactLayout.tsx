// src/layouts/CompactLayout.tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from './../../styles/ThemeProvider';
import Header from './../Header';
import Footer from './../Footer';

type Props = {
  children: React.ReactNode;
};

const CompactLayout: React.FC<Props> = ({ children }) => {
  const { colors, layout } = useAppTheme();

  return (
    <SafeAreaView
      style={[
        styles.root,
        { backgroundColor: colors.background },
      ]}
    >
      <Header />

      <View style={styles.centerWrapper}>
        <View
          style={[
            styles.content,
            { maxWidth: layout.maxWidth },
          ]}
        >
          {children}
        </View>
      </View>

      <Footer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  centerWrapper: {
    flex: 1,
    alignItems: 'center',   
  },
  content: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
});

export default CompactLayout;
