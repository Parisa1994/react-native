import { useEffect, useState } from 'react';
import * as Font from 'expo-font';
import { Asset } from 'expo-asset';

export default function useLoadResources() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        await Font.loadAsync({
          'Anjoman-FaNum-Regular': require('./../../assets/fonts/Anjoman-FaNum-Medium.woff'),
        });

        await Asset.loadAsync([
          require('../assets/images/logo.png'),
        ]);

        // هر ریسورس دیگه‌ای که موقع لانچ لازم داری اینجا لود کن
      } catch (e) {
        console.warn('Error loading resources', e);
      } finally {
        setIsReady(true);
      }
    }

    load();
  }, []);

  return { isReady };
}
