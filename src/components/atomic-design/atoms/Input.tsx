
import React, { useState } from 'react';

import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { TextInputProps } from 'react-native';

import Text from './Text';

import { useTheme } from '@/theme/ThemeContext';
import { spacing, borderRadius } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  password?: boolean;
}

export default function Input({
  label,
  error,
  password = false,
  style,
  ...props
}: InputProps) {
  const { colors } = useTheme();

  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={styles.label}>
          {label}
        </Text>
      ) : null}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor: error
              ? colors.error
              : colors.border,
          },
        ]}
      >
        <TextInput
          {...props}
          accessibilityLabel={
            props.accessibilityLabel ?? label
          }
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={
            password ? !visible : props.secureTextEntry
          }
          style={[
            styles.input,
            { color: colors.text },
            style,
          ]}
        />

        {password && (
          <Pressable
            onPress={() => setVisible(value => !value)}
            accessibilityRole="button"
            accessibilityLabel={
              visible
                ? 'Masquer le mot de passe'
                : 'Afficher le mot de passe'
            }
          >
            <Text
              variant="caption"
              style={{ color: colors.primary }}
            >
              {visible ? 'Masquer' : 'Afficher'}
            </Text>
          </Pressable>
        )}
      </View>

      {error ? (
        <Text
          variant="caption"
          style={{ color: colors.error }}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  label: {
    fontWeight: typography.fontWeight.medium,
  },
  inputContainer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderRadius: borderRadius.md,
  },
  input: {
    flex: 1,
    fontSize: typography.fontSize.md,
    paddingVertical: spacing.md,
  },
});
