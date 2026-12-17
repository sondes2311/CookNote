
import React from 'react';

import {
  FlatList,
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import type { ImageSourcePropType } from 'react-native';

import RecipeCard from '@/components/atomic-design/molecules/RecipeCard';
import Text from '@/components/atomic-design/atoms/Text';
import Button from '@/components/atomic-design/atoms/Button';

import { useTheme } from '@/theme/ThemeContext';
import { spacing } from '@/theme/spacing';

export interface RecipeListItem {
  id: string;
  title: string;
  category: string;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  image?: ImageSourcePropType;
}

interface RecipeListProps {
  recipes: RecipeListItem[];
  favoriteIds?: string[];
  loading?: boolean;
  error?: string | null;
  onRecipePress: (id: string) => void;
  onFavoritePress?: (id: string) => void;
  onRetry?: () => void;
  emptyMessage?: string;
}

export default function RecipeList({
  recipes,
  favoriteIds = [],
  loading = false,
  error = null,
  onRecipePress,
  onFavoritePress,
  onRetry,
  emptyMessage = 'Aucune recette trouvÃ©e',
}: RecipeListProps) {
  const { colors } = useTheme();

  // Ã‰tat de chargement
  if (loading) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text muted>
          Chargement des recettes...
        </Text>
      </View>
    );
  }

  // Ã‰tat d'erreur
  if (error) {
    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateIcon}>
          âš ï¸
        </Text>

        <Text
          variant="subtitle"
          style={{ color: colors.error }}
        >
          Une erreur est survenue
        </Text>

        <Text muted style={styles.centerText}>
          {error}
        </Text>

        {onRetry && (
          <Button
            title="RÃ©essayer"
            onPress={onRetry}
          />
        )}
      </View>
    );
  }

  // Liste des recettes
  return (
    <FlatList
      data={recipes}
      keyExtractor={item => item.id}
      numColumns={2}
      contentContainerStyle={styles.listContent}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <View style={styles.stateContainer}>
          <Text style={styles.stateIcon}>
            ðŸ½ï¸
          </Text>

          <Text
            variant="subtitle"
            style={styles.centerText}
          >
            {emptyMessage}
          </Text>

          <Text muted style={styles.centerText}>
            Essayez une autre recherche.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.cardContainer}>
          <RecipeCard
            title={item.title}
            category={item.category}
            duration={item.duration}
            difficulty={item.difficulty}
            image={item.image}
            isFavorite={favoriteIds.includes(item.id)}
            onPress={() => onRecipePress(item.id)}
            onFavoritePress={
              onFavoritePress
                ? () => onFavoritePress(item.id)
                : undefined
            }
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: spacing.lg,
    gap: spacing.md,
  },

  row: {
    gap: spacing.md,
  },

  cardContainer: {
    flex: 1,
    maxWidth: '50%',
  },

  stateContainer: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },

  stateIcon: {
    fontSize: 48,
  },

  centerText: {
    textAlign: 'center',
  },
});

