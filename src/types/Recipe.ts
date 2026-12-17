
export type Difficulty =
  | 'easy'
  | 'medium'
  | 'hard';

export type RecipeCategory =
  | 'starter'
  | 'main'
  | 'dessert'
  | 'breakfast'
  | 'snack';

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: RecipeCategory;
  difficulty: Difficulty;
  duration: number;
  servings: number;
  ingredients: Ingredient[];
  steps: string[];
  image: string;
  isPersonal: boolean;
  userId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const CATEGORY_LABELS: Record<
  RecipeCategory,
  string
> = {
  starter: 'Entrées',
  main: 'Plats principaux',
  dessert: 'Desserts',
  breakfast: 'Petits-déjeuners',
  snack: 'Collations',
};

export const DIFFICULTY_LABELS: Record<
  Difficulty,
  string
> = {
  easy: 'Facile',
  medium: 'Moyen',
  hard: 'Difficile',
};
