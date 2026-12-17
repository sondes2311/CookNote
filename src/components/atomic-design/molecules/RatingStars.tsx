
import React from 'react';

import {
  View,
  Pressable,
  StyleSheet,
} from 'react-native';

import Text from '@/components/atomic-design/atoms/Text';

import { useTheme } from '@/theme/ThemeContext';
import { spacing } from '@/theme/spacing';

interface RatingStarsProps {
  rating: number;
  onChange?: (rating: number) => void;
  size?: number;
  readonly?: boolean;
}

export default function RatingStars({
  rating,
  onChange,
  size = 32,
  readonly = false,
}: RatingStarsProps) {
  const { colors } = useTheme();

  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.container}>
      <View style={styles.stars}>
        {stars.map(star => (
          <Pressable
            key={star}
            disabled={readonly || !onChange}
            onPress={() => onChange?.(star)}
            accessibilityRole="button"
            accessibilityLabel={`${star} Ã©toile(s) sur 5`}
            accessibilityState={{
              selected: star <= rating,
              disabled: readonly || !onChange,
            }}
            hitSlop={4}
          >
            <Text
              style={{
                fontSize: size,
                color:
                  star <= rating
                    ? colors.accent
                    : colors.textSecondary,
              }}
            >
              {star <= rating ? 'â˜…' : 'â˜†'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text variant="caption" muted>
        {rating}/5
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.xs,
  },

  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});

