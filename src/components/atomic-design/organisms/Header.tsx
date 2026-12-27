
import React from 'react';

import {
  View,
  Pressable,
  StyleSheet,
} from 'react-native';

import Text from '@/components/atomic-design/atoms/Text';

import { useTheme } from '@/theme/ThemeContext';
import { spacing, borderRadius } from '@/theme/spacing';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  onProfilePress?: () => void;
}

export default function Header({
  title,
  subtitle,
  showBack = false,
  onBackPress,
  onProfilePress,
}: HeaderProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          borderBottomColor: colors.border,
        },
      ]}
    >
      {showBack && onBackPress && (
        <Pressable
          onPress={onBackPress}
          accessibilityRole="button"
          accessibilityLabel="Retour"
          style={[
            styles.iconButton,
            { backgroundColor: colors.surface },
          ]}
        >
          <Text
            style={[styles.backIcon, { color: colors.primary }]}
          >
            ‹
          </Text>
        </Pressable>
      )}

      <View style={styles.content}>
        <Text
          variant="title"
          style={{ color: colors.primary }}
        >
          {title}
        </Text>

        {subtitle ? (
          <Text
            variant="caption"
            muted
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {onProfilePress && (
        <Pressable
          onPress={onProfilePress}
          accessibilityRole="button"
          accessibilityLabel="Ouvrir le profil"
          style={[
            styles.iconButton,
            styles.thinBorder, { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={styles.profileIcon}>
            👤
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
    backIcon: { fontSize: 24 },
    thinBorder: { borderWidth: 1 },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  content: {
    flex: 1,
    gap: spacing.xs,
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileIcon: {
    fontSize: 22,
  },
});

