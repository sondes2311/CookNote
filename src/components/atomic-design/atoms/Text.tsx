
import React from 'react';

import {
  Text as NativeText,
  StyleSheet,
} from 'react-native';

import type { TextProps as NativeTextProps } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { typography } from '@/theme/typography';

type TextVariant =
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption';

interface TextProps extends NativeTextProps {
  variant?: TextVariant;
  muted?: boolean;
}

export default function Text({
  variant = 'body',
  muted = false,
  style,
  children,
  ...props
}: TextProps) {
  const { colors } = useTheme();

  return (
    <NativeText
      {...props}
      style={[
        styles[variant],
        {
          color: muted
            ? colors.textSecondary
            : colors.text,
        },
        style,
      ]}
    >
      {children}
    </NativeText>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  body: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.regular,
  },
  caption: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.regular,
  },
});
