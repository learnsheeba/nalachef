export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

export interface Nutrition {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Recipe {
  id?: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: string;
  ingredients: Ingredient[];
  instructions: string[];
  nutrition?: Nutrition;
  tips?: string[];
  image?: string;
  category?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface Review {
  id: string;
  userName: string;
  userTitle: string;
  rating: number;
  comment: string;
  avatar: string;
  dishPrepared: string;
  date: string;
  likes: number;
}
