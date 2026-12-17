
export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  white: string;
}

export const lightColors: ThemeColors = {
  primary: '#2D6A4F',
  secondary: '#95D5B2',
  accent: '#F4A261',
  background: '#FFF8EE',
  surface: '#FFFFFF',
  text: '#263238',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
  white: '#FFFFFF',
};

export const darkColors: ThemeColors = {
  primary: '#74C69D',
  secondary: '#40916C',
  accent: '#F4A261',
  background: '#121A16',
  surface: '#1E2B24',
  text: '#F1F5F3',
  textSecondary: '#A7B5AD',
  border: '#35463D',
  error: '#F87171',
  success: '#4ADE80',
  warning: '#FBBF24',
  white: '#FFFFFF',
};
