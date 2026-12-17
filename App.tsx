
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

import Button from '@/components/atoms/Button';
import Text from '@/components/atoms/Text';
import Input from '@/components/atoms/Input';
import Badge from '@/components/atoms/Badge';

function DesignSystemScreen() {
  const { colors, isDark, toggleTheme } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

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

        <View style={styles.section}>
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
        </View>

        <Text variant="subtitle">
          Difficultés
        </Text>

        <View style={styles.badges}>
          <Badge label="Facile" variant="success" />
          <Badge label="Moyen" variant="warning" />
          <Badge label="Difficile" variant="error" />
        </View>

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
});
