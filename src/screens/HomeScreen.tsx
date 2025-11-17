import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../styles/ThemeProvider';
import CompactLayout from "./../components/layout/CompactLayout";

// import CommonButton from '../components/CommonButton';

const HomeScreen: React.FC = () => {
  const { colors, layout } = useAppTheme();

  return (
    <CompactLayout>
    <SafeAreaView
      style={[
        styles.root,
        { backgroundColor: colors.background },
      ]}
    >
      <View
        style={[
          styles.container,
          {
            maxWidth: layout.maxWidth, 
          },
        ]}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.title, { color: colors.text }]}>
            صفحهٔ اصلی
          </Text>

          <Text style={[styles.subtitle, { color: colors.muted }]}>
            این یک نمونهٔ ساده از استایل‌دهی سبک با تم و حداکثر عرض ۷۶۸ است.
          </Text>

          {/* مثال بخش کارت/باکس */}
          <View
            style={[
              styles.card,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={[styles.cardText, { color: '#FFFFFF' }]}>
              این‌جا می‌تونی آمار یا اطلاعات مهم صفحه را نمایش بدهی.
            </Text>
          </View>

          {/* اگر CommonButton داری، این‌طوری استفاده کن */}
          {/* 
          <CommonButton
            title="ادامه"
            onPress={() => console.log('pressed')}
          />
          */}
        </ScrollView>
      </View>
    </SafeAreaView>
    </CompactLayout>
  );
};

const styles = StyleSheet.create({
  root: {
    
    flex: 1,
    alignItems: 'center'
  },
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 24,
     backgroundColor: '#ffff'
  },
  scrollContent: {
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'right',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
    textAlign: 'right',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'right',
  },
});

export default HomeScreen;
