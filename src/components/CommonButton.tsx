import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
//import theme from '../styles/theme';

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
};

export default function CommonButton({ title, onPress, disabled }: Props) {
  return (
    <TouchableOpacity style={[styles.button, disabled && styles.disabled]} onPress={onPress} activeOpacity={0.8} disabled={disabled}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    //backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: 'white',
    fontWeight: '600',
  },
});
