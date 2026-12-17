
export type Rating = 1 | 2 | 3 | 4 | 5;

export interface JournalEntry {
  id: string;
  userId: string;
  recipeId: string;
  recipeTitle: string;
  photoUri: string;
  date: string;
  rating: Rating;
  comment: string;
  createdAt: string;
  updatedAt?: string;
}
