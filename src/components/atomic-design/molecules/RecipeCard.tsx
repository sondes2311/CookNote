
import React from 'react';

import {
  View,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { ImageSourcePropType } from 'react-native';

import Text from '@/components/atomic-design/atoms/Text';
import Badge from '@/components/atomic-design/atoms/Badge';

import { useTheme } from '@/theme/ThemeContext';
import { spacing, borderRadius } from '@/theme/spacing';

type Difficulty = 'easy' | 'medium' | 'hard';

interface RecipeCardProps {
  title: string;
  category: string;
  duration: number;
  difficulty: Difficulty;
  image?: ImageSourcePropType;
  isFavorite?: boolean;
  onPress: () => void;
  onFavoritePress?: () => void;
}

const difficultyConfig = {
  easy: {
    label: 'Facile',
    variant: 'success',
  },
  medium: {
    label: 'Moyen',
    variant: 'warning',
  },
  hard: {
    label: 'Difficile',
    variant: 'error',
  },
} as const;

export default function RecipeCard({
  title,
  category,
  duration,
  difficulty,
  image,
  isFavorite = false,
  onPress,
  onFavoritePress,
}: RecipeCardProps) {
  const { colors } = useTheme();

  const difficultyInfo = difficultyConfig[difficulty];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Voir la recette ${title}`}
      >
        {image ? (
          <Image
            source={image}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              styles.placeholder,
              {
                backgroundColor: colors.secondary,
              },
            ]}
          >
            <Text style={styles.placeholderIcon}>
              ðŸ½ï¸
            </Text>
          </View>
        )}

        <View style={styles.content}>
          <Text
            variant="subtitle"
            numberOfLines={2}
          >
            {title}
          </Text>

          <Text variant="caption" muted>
            {category}
          </Text>

          <Text variant="caption" muted>
            â± {duration} min
          </Text>

          <Badge
            label={difficultyInfo.label}
            variant={difficultyInfo.variant}
          />
        </View>
      </Pressable>

      {onFavoritePress && (
        <Pressable
          onPress={onFavoritePress}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite
              ? 'Retirer des favoris'
              : 'Ajouter aux favoris'
          }
          accessibilityState={{
            selected: isFavorite,
          }}
          style={[
            styles.favorite,
            { backgroundColor: colors.surface },
          ]}
        >
          <Text
            style={{
              fontSize: 24,
              color: isFavorite
                ? colors.error
                : colors.textSecondary,
            }}
          >
            {isFavorite ? 'â™¥' : 'â™¡'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: 140,
  },

  placeholder: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },

  placeholderIcon: {
    fontSize: 48,
  },

  content: {
    padding: spacing.md,
    gap: spacing.sm,
  },

  favorite: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 38,
    height: 38,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

