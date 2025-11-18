import React, { useEffect } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Launch'>;

export default function LaunchScreen({ navigation }: Props) {

   useEffect(() => {
   
      navigation.replace('Home');
      
  }, []);


  //  useEffect(() => {
  //   const init = async () => {
  //     try {
  //       const token = await AsyncStorage.getItem('access_token');  
  //       if (token) {
  //         navigation.replace('Home');
  //       } else {
  //         navigation.replace('Login');
  //       }
  //     } catch (e) {
  //       navigation.replace('Login');
  //     }
  //   };

  //   init();
  // }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>به اپ نمونه خوش آمدی</Text>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    marginBottom: 12,
    
  },
});
