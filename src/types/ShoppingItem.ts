
export interface ShoppingItem {
  id: string;
  userId: string;
  recipeId: string;
  recipeTitle: string;
  ingredientId: string;
  name: string;
  quantity: number;
  unit: string;
  checked: boolean;
  createdAt: string;
}

export interface ShoppingSection {
  title: string;
  recipeId: string;
  data: ShoppingItem[];
}
