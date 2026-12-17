
import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  ThemeProvider,
  useTheme,
} from '@/theme/ThemeContext';

import { spacing } from '@/theme/spacing';

import Button from '@/components/atoms/Button';
import SearchBar from '@/components/molecules/SearchBar';

import Header from '@/components/organisms/Header';
import RecipeList from '@/components/organisms/RecipeList';

import type {
  RecipeListItem,
} from '@/components/organisms/RecipeList';

const testRecipes: RecipeListItem[] = [
  {
    id: '1',
    title: 'Pâtes à la tomate',
    category: 'Plats principaux',
    duration: 25,
    difficulty: 'easy',
  },
  {
    id: '2',
    title: 'Salade composée',
    category: 'Entrées',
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
    title: 'Gâteau au chocolat',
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
  const { colors, isDark, toggleTheme } = useTheme();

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

      <Header
        title="🍳 CookNote"
        subtitle="Que cuisine-t-on aujourd'hui ?"
        onProfilePress={() =>
          Alert.alert('Profil', 'Page profil')
        }
      />

      <View style={styles.controls}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
        />

        <Button
          title={
            isDark
              ? '☀️ Thème clair'
              : '🌙 Thème sombre'
          }
          variant="secondary"
          onPress={toggleTheme}
        />

        <View style={styles.testRow}>
          <View style={styles.testButton}>
            <Button
              title="Succès"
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
            ? 'Impossible de récupérer les recettes.'
            : null
        }
        onFavoritePress={toggleFavorite}
        onRecipePress={id =>
          Alert.alert('Recette', `Recette ${id}`)
        }
        onRetry={() => setTestState('success')}
      />
    </SafeAreaView>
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
  container: {
    flex: 1,
  },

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
