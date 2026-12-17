
import React, { useState } from 'react';

import {
  View,
  ScrollView,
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

// Atomes
import Button from '@/components/atoms/Button';
import Text from '@/components/atoms/Text';
import Input from '@/components/atoms/Input';
import Badge from '@/components/atoms/Badge';

// Molécules
import SearchBar from '@/components/molecules/SearchBar';
import RecipeCard from '@/components/molecules/RecipeCard';
import RatingStars from '@/components/molecules/RatingStars';

function DesignSystemScreen() {
  const { colors, isDark, toggleTheme } = useTheme();

  // États des atomes
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // États des molécules
  const [search, setSearch] = useState('');
  const [rating, setRating] = useState(3);
  const [favorite, setFavorite] = useState(false);

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          variant="title"
          style={{ color: colors.primary }}
        >
          🍳 CookNote
        </Text>

        <Text variant="subtitle">
          Design System
        </Text>

        <Text muted>
          Test des composants réutilisables
        </Text>

        {/* ======================== */}
        {/* B3 - TEST DES ATOMES     */}
        {/* ======================== */}

        <View style={styles.section}>
          <Text variant="title">
            Test des atomes
          </Text>

          <Input
            label="Adresse email"
            placeholder="exemple@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            label="Mot de passe"
            placeholder="Votre mot de passe"
            value={password}
            onChangeText={setPassword}
            password
            autoCapitalize="none"
            error={
              password.length > 0 && password.length < 8
                ? 'Minimum 8 caractères'
                : undefined
            }
          />

          <Button
            title="Se connecter"
            onPress={() =>
              Alert.alert('Test', 'Bouton principal')
            }
          />

          <Button
            title="Créer un compte"
            variant="secondary"
            onPress={() =>
              Alert.alert('Test', 'Bouton secondaire')
            }
          />

          <Button
            title="Supprimer"
            variant="danger"
            onPress={() =>
              Alert.alert('Test', 'Bouton danger')
            }
          />

          <Button
            title="Chargement"
            loading
            onPress={() => {}}
          />

          <Text variant="subtitle">
            Difficultés
          </Text>

          <View style={styles.badges}>
            <Badge
              label="Facile"
              variant="success"
            />

            <Badge
              label="Moyen"
              variant="warning"
            />

            <Badge
              label="Difficile"
              variant="error"
            />
          </View>
        </View>

        {/* ======================== */}
        {/* B4 - TEST DES MOLÉCULES  */}
        {/* ======================== */}

        <View
          style={[
            styles.separator,
            { backgroundColor: colors.border },
          ]}
        />

        <View style={styles.section}>
          <Text variant="title">
            Test des molécules
          </Text>

          {/* SearchBar */}

          <Text variant="subtitle">
            Recherche
          </Text>

          <SearchBar
            value={search}
            onChangeText={setSearch}
          />

          <Text muted>
            Recherche : {search || 'Aucune recherche'}
          </Text>

          {/* RecipeCard */}

          <Text variant="subtitle">
            Carte de recette
          </Text>

          <RecipeCard
            title="Pâtes à la tomate"
            category="Plats principaux"
            duration={25}
            difficulty="easy"
            isFavorite={favorite}
            onFavoritePress={() =>
              setFavorite(previous => !previous)
            }
            onPress={() =>
              Alert.alert(
                'Recette',
                'Ouverture du détail de la recette',
              )
            }
          />

          <Text muted>
            {favorite
              ? 'Recette ajoutée aux favoris'
              : 'Recette non ajoutée aux favoris'}
          </Text>

          {/* RatingStars */}

          <Text variant="subtitle">
            Notation de la recette
          </Text>

          <RatingStars
            rating={rating}
            onChange={setRating}
          />

          <Text muted>
            Note sélectionnée : {rating}/5
          </Text>
        </View>

        {/* ======================== */}
        {/* CHANGEMENT DU THÈME      */}
        {/* ======================== */}

        <View
          style={[
            styles.separator,
            { backgroundColor: colors.border },
          ]}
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

      </ScrollView>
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

  content: {
    padding: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing.xxxl,
  },

  section: {
    gap: spacing.md,
    marginVertical: spacing.lg,
  },

  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  separator: {
    height: 1,
    marginVertical: spacing.md,
  },
});
