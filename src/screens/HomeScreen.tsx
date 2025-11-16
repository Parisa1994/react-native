import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CommonButton from '../components/CommonButton';
import theme from '../styles/theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>صفحهٔ اصلی</Text>
      <Text style={styles.subtitle}>این یک نمونهٔ ساده است تا استراکچر را ببینی.</Text>
      <CommonButton title="مثال دکمه" onPress={() => console.log('pressed')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: theme.colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: theme.colors.text,
    marginBottom: 20,
  },
});
