import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { useAppTheme } from '../styles/ThemeProvider';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const Footer: React.FC = () => {
  const { colors } = useAppTheme();
  const navigation = useNavigation<Navigation>();

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: colors.background },
      ]}
    >
      <TouchableOpacity
        style={styles.iconWrapper}
        onPress={() => navigation.navigate('Home')}
      >
        <Ionicons name="home" size={28} color="gray" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.iconWrapper}
        onPress={() => navigation.navigate('Profile')}
      >
        <Ionicons name="person" size={28} color="gray" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.iconWrapper}
        onPress={() => navigation.navigate('Contact')}
      >
        <Ionicons name="call" size={28} color="gray" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,           // که فوتر کل ارتفاع صفحه رو نگیره
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  iconWrapper: {
    padding: 8,
  },
});

export default Footer;
