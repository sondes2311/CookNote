
import React from 'react';

import type { ReactNode } from 'react';

import {
  View,
  ScrollView,
  StatusBar,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '@/components/atomic-design/organisms/Header';

import { useTheme } from '@/theme/ThemeContext';
import { spacing } from '@/theme/spacing';

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  onProfilePress?: () => void;
  scrollable?: boolean;
  padded?: boolean;
  keyboardAvoiding?: boolean;
}

export default function AppLayout({
  children,
  title,
  subtitle,
  showBack = false,
  onBackPress,
  onProfilePress,
  scrollable = false,
  padded = true,
  keyboardAvoiding = false,
}: AppLayoutProps) {
  const { colors, isDark } = useTheme();

  const content = scrollable ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.scrollContent,
        padded && styles.padding,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={[
        styles.flex,
        padded && styles.padding,
      ]}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        barStyle={
          isDark ? 'light-content' : 'dark-content'
        }
      />

      {title ? (
        <Header
          title={title}
          subtitle={subtitle}
          showBack={showBack}
          onBackPress={onBackPress}
          onProfilePress={onProfilePress}
        />
      ) : null}

      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : 'height'
          }
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  flex: {
    flex: 1,
  },

  padding: {
    padding: spacing.lg,
  },

  scrollContent: {
    flexGrow: 1,
  },
});

