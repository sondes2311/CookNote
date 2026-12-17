
import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import {
  ThemeProvider,
  useTheme,
} from '@/theme/ThemeContext';

import { spacing } from '@/theme/spacing';

import Button from '@/components/atomic-design/atoms/Button';
import SearchBar from '@/components/atomic-design/molecules/SearchBar';

import RecipeList from '@/components/atomic-design/organisms/RecipeList';

import type {
  RecipeListItem,
} from '@/components/atomic-design/organisms/RecipeList';

import AppLayout from '@/components/atomic-design/templates/AppLayout';

const testRecipes: RecipeListItem[] = [
  {
    id: '1',
    title: 'PÃ¢tes Ã  la tomate',
    category: 'Plats principaux',
    duration: 25,
    difficulty: 'easy',
  },
  {
    id: '2',
    title: 'Salade composÃ©e',
    category: 'EntrÃ©es',
    duration: 15,
    difficulty: 'easy',
  },
  {
    id: '3',
    title: 'Poulet au four',
    category: 'Plats principaux',
    duration: 45,
    difficulty: 'medium',
  },
  {
    id: '4',
    title: 'GÃ¢teau au chocolat',
    category: 'Desserts',
    duration: 60,
    difficulty: 'hard',
  },
];

type TestState =
  | 'success'
  | 'loading'
  | 'error'
  | 'empty';

function DesignSystemScreen() {
  const { isDark, toggleTheme } = useTheme();

  const [search, setSearch] = useState('');

  const [favoriteIds, setFavoriteIds] =
    useState<string[]>([]);

  const [testState, setTestState] =
    useState<TestState>('success');

  const filteredRecipes = testRecipes.filter(
    recipe =>
      recipe.title
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  function toggleFavorite(id: string) {
    setFavoriteIds(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id],
    );
  }

  return (
    <AppLayout
      title="ðŸ³ CookNote"
      subtitle="Que cuisine-t-on aujourd'hui ?"
      padded={false}
      scrollable={false}
      onProfilePress={() =>
        Alert.alert('Profil', 'Page profil')
      }
    >
      <View style={styles.controls}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
        />

        <Button
          title={
            isDark
              ? 'â˜€ï¸ ThÃ¨me clair'
              : 'ðŸŒ™ ThÃ¨me sombre'
          }
          variant="secondary"
          onPress={toggleTheme}
        />

        <View style={styles.testRow}>
          <View style={styles.testButton}>
            <Button
              title="SuccÃ¨s"
              onPress={() =>
                setTestState('success')
              }
            />
          </View>

          <View style={styles.testButton}>
            <Button
              title="Chargement"
              onPress={() =>
                setTestState('loading')
              }
            />
          </View>
        </View>

        <View style={styles.testRow}>
          <View style={styles.testButton}>
            <Button
              title="Erreur"
              variant="danger"
              onPress={() =>
                setTestState('error')
              }
            />
          </View>

          <View style={styles.testButton}>
            <Button
              title="Liste vide"
              variant="secondary"
              onPress={() =>
                setTestState('empty')
              }
            />
          </View>
        </View>
      </View>

      <RecipeList
        recipes={
          testState === 'empty'
            ? []
            : filteredRecipes
        }
        favoriteIds={favoriteIds}
        loading={testState === 'loading'}
        error={
          testState === 'error'
            ? 'Impossible de rÃ©cupÃ©rer les recettes.'
            : null
        }
        onFavoritePress={toggleFavorite}
        onRecipePress={id =>
          Alert.alert('Recette', `Recette ${id}`)
        }
        onRetry={() =>
          setTestState('success')
        }
      />
    </AppLayout>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <DesignSystemScreen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  controls: {
    padding: spacing.lg,
    gap: spacing.md,
  },

  testRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  testButton: {
    flex: 1,
  },
});

