import { Recipe, Review } from "./types";

export const PRELOADED_RECIPES: Recipe[] = [
  {
    id: "tuscan-chicken",
    title: "Tuscan Sun Garlic Chicken",
    description: "An exquisite, rich pan-seared chicken breast bathed in a garlic-parmesan cream sauce, infused with tangy sun-dried tomatoes, fresh spinach, and sweet basil.",
    category: "Classic Dinners",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 4,
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800",
    ingredients: [
      { name: "Chicken Breasts", amount: 4, unit: "pieces" },
      { name: "Olive Oil", amount: 2, unit: "tbsp" },
      { name: "Garlic Cloves (minced)", amount: 5, unit: "pcs" },
      { name: "Sun-dried Tomatoes (chopped)", amount: 120, unit: "g" },
      { name: "Heavy Cream", amount: 240, unit: "ml" },
      { name: "Chicken Broth", amount: 120, unit: "ml" },
      { name: "Parmesan Cheese (grated)", amount: 75, unit: "g" },
      { name: "Fresh Spinach", amount: 150, unit: "g" },
      { name: "Italian Seasoning", amount: 1, unit: "tsp" },
      { name: "Salt & Black Pepper", amount: 1, unit: "to taste" }
    ],
    instructions: [
      "Season chicken breasts generously with Italian seasoning, salt, and black pepper on both sides.",
      "Heat olive oil in a large skillet over medium-high heat. Sear chicken for 5-6 minutes on each side until golden and cooked through. Transfer to a plate and keep warm.",
      "In the same skillet, reduce heat to medium. Add minced garlic and cook for 1 minute until highly aromatic.",
      "Pour in chicken broth, heavy cream, and grated parmesan cheese. Simmer for 3 minutes, stirring continuously to build a glossy cream sauce.",
      "Stir in chopped sun-dried tomatoes and fresh spinach. Cook for 2 minutes until spinach is fully wilted.",
      "Return seared chicken breasts to the skillet, spooning the luxurious Tuscan cream sauce over them. Garnish with basil and serve hot."
    ],
    nutrition: {
      calories: 480,
      protein: "38g",
      carbs: "8g",
      fat: "32g"
    },
    tips: [
      "Use freshly grated Parmigiano-Reggiano for optimal creamy melting; pre-shredded cheese can make the cream sauce gritty.",
      "Pairs beautifully with a crisp Pinot Grigio or buttery Chardonnay."
    ]
  },
  {
    id: "matcha-tiramisu",
    title: "Kyoto Matcha Velvet Tiramisu",
    description: "A gorgeous Japanese-Italian fusion dessert layering light ladyfingers soaked in sweet ceremonial matcha tea and sake, with a cloud-like mascarpone sabayon cream.",
    category: "Gourmet Desserts",
    prepTime: "25 mins",
    cookTime: "0 mins",
    servings: 6,
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1536680465759-35c470bfde50?auto=format&fit=crop&q=80&w=800",
    ingredients: [
      { name: "Mascarpone Cheese", amount: 250, unit: "g" },
      { name: "Egg Yolks", amount: 3, unit: "pcs" },
      { name: "Powdered Sugar", amount: 80, unit: "g" },
      { name: "Heavy Cream (whipped)", amount: 150, unit: "ml" },
      { name: "Ceremonial Matcha Powder", amount: 3, unit: "tbsp" },
      { name: "Hot Water (80°C)", amount: 200, unit: "ml" },
      { name: "Sweet Sake or Mirin", amount: 2, unit: "tbsp" },
      { name: "Savoiardi Ladyfingers", amount: 20, unit: "pieces" }
    ],
    instructions: [
      "Whisk egg yolks and powdered sugar together in a heatproof bowl set over a pot of simmering water (double boiler) for 5 minutes until pale and thick.",
      "Remove yolks from heat, let cool slightly, then fold in mascarpone cheese gently until silky and smooth.",
      "In a separate bowl, whip heavy cream to soft peaks, then fold into the mascarpone sabayon cream to lighten it.",
      "Whisk 2 tablespoons of matcha powder with hot water and sake in a wide bowl until smooth and frothy.",
      "Quickly dip each ladyfinger into the matcha mixture (about 1 second per side) and arrange a single tight layer in a serving dish.",
      "Spoon half of the light mascarpone cream over the ladyfingers. Dip and layer remaining ladyfingers, then top with the remaining cream.",
      "Cover and refrigerate for at least 4 hours (ideally overnight). Dust with the remaining matcha powder just before serving for a vibrant green velvet top."
    ],
    nutrition: {
      calories: 320,
      protein: "6g",
      carbs: "34g",
      fat: "18g"
    },
    tips: [
      "Ceremonial grade matcha is highly recommended to avoid any bitter or grassy notes in this delicate dessert.",
      "If avoiding alcohol, substitute the sake with 1 tsp of high-quality vanilla bean paste in the dipping tea."
    ]
  },
  {
    id: "szechuan-noodles",
    title: "Szechuan Fire Chilli Noodles",
    description: "Satisfying hand-pulled noodles tossed in home-infused red chilli oil, roasted sesame paste, fresh black vinegar, toasted sesame seeds, and crushed Szechuan peppercorns.",
    category: "Spicy Street Food",
    prepTime: "10 mins",
    cookTime: "8 mins",
    servings: 2,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800",
    ingredients: [
      { name: "Ramen or Wheat Noodles", amount: 200, unit: "g" },
      { name: "House Chilli Oil", amount: 3, unit: "tbsp" },
      { name: "Szechuan Peppercorns (crushed)", amount: 1, unit: "tsp" },
      { name: "Chinese Black Vinegar", amount: 2, unit: "tbsp" },
      { name: "Soy Sauce", amount: 1.5, unit: "tbsp" },
      { name: "Sesame Paste or Tahini", amount: 1, unit: "tbsp" },
      { name: "Garlic (finely grated)", amount: 3, unit: "cloves" },
      { name: "Scallions (finely sliced)", amount: 2, unit: "stems" },
      { name: "Roasted Peanuts (crushed)", amount: 2, unit: "tbsp" }
    ],
    instructions: [
      "Cook wheat noodles in a pot of boiling salted water according to package instructions (approx. 4-6 minutes) until al dente.",
      "While noodles cook, whisk together chilli oil, black vinegar, soy sauce, sesame paste, grated garlic, and crushed Szechuan peppercorns directly in your serving bowls.",
      "Drain noodles, reserving 3 tablespoons of the hot, starchy noodle cooking water.",
      "Whisk the reserved noodle water into the sauce in each bowl to create a smooth, glossy emulsion that clings to noodles.",
      "Divide hot noodles into the bowls and toss vigorously so every strand is glistening with spicy Szechuan sauce.",
      "Top generously with sliced scallions, crushed roasted peanuts, and an extra drizzle of aromatic chilli oil before serving immediately."
    ],
    nutrition: {
      calories: 450,
      protein: "11g",
      carbs: "59g",
      fat: "19g"
    },
    tips: [
      "Briefly toast your Szechuan peppercorns in a dry skillet before grinding them to release their signature tingly, citrusy numbness.",
      "For extra protein, fold in cooked minced pork, seared tofu cubes, or a poached egg."
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    userName: "Clara Sterling",
    userTitle: "Ardent Home Cook & Food Blogger",
    rating: 5,
    comment: "I scaled the Tuscan Garlic Chicken to 8 servings for our family gathering, and the NalaChef ingredient scaler made it completely foolproof. No math, perfect sauce density! Having the step-by-step checklist on my tablet screen while cooking was a game-changer.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    dishPrepared: "Tuscan Sun Garlic Chicken",
    date: "2 days ago",
    likes: 42
  },
  {
    id: "rev-2",
    userName: "Chef Marcus Vance",
    userTitle: "Culinary Arts Instructor",
    rating: 5,
    comment: "As a professional chef, I was skeptical of 'AI recipe helpers.' But the NalaChef landing page's interactive recipe integration is spectacular. The substitution recommendations from the AI Chef are chemically sound and highly creative. Substituting sake in the Tiramisu gave a beautiful floral note!",
    avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=150",
    dishPrepared: "Kyoto Matcha Velvet Tiramisu",
    date: "1 week ago",
    likes: 128
  },
  {
    id: "rev-3",
    userName: "Renée Takahashi",
    userTitle: "Busy Working Parent",
    rating: 4,
    comment: "The Szechuan Fire Noodles are my absolute go-to now. I love typing what random ingredients are left in my fridge into the 'NalaChef Spark AI' and getting an customized recipe in 10 seconds. Highly recommend downloading the mobile app. The UI is gorgeous!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    dishPrepared: "Szechuan Fire Chilli Noodles",
    date: "3 days ago",
    likes: 19
  }
];
