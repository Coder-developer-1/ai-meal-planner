// Mock AI Meal Plan Generator
// Generates realistic, responsive mock data based on user selections

const MEAL_TEMPLATES = {
  Vegetarian: {
    breakfast: [
      {
        name: "Avocado & Spinach Toast",
        prepTime: 10,
        description: "Toasted sourdough topped with mashed avocado, fresh baby spinach, cherry tomatoes, and a sprinkle of pumpkin seeds.",
        ingredients: ["Sourdough Bread", "Avocado", "Baby Spinach", "Cherry Tomatoes", "Pumpkin Seeds", "Olive Oil"],
        instructions: [
          "Toast the sourdough bread to your desired crispness.",
          "Mash the avocado with a pinch of salt, pepper, and lemon juice.",
          "Spread the avocado over the toast, then layer with fresh baby spinach and halved cherry tomatoes.",
          "Drizzle with olive oil and top with pumpkin seeds."
        ],
        icon: "FaToast"
      },
      {
        name: "Berry & Almond Oatmeal Bowl",
        prepTime: 15,
        description: "Warm rolled oats cooked in almond milk, topped with fresh mixed berries, sliced almonds, and a drizzle of maple syrup.",
        ingredients: ["Rolled Oats", "Almond Milk", "Mixed Berries", "Sliced Almonds", "Maple Syrup", "Chia Seeds"],
        instructions: [
          "In a small saucepan, bring almond milk and oats to a simmer.",
          "Cook for 5-8 minutes, stirring frequently, until oats are creamy.",
          "Transfer to a bowl and top with fresh berries, sliced almonds, chia seeds, and maple syrup."
        ],
        icon: "FaBowl"
      },
      {
        name: "Greek Yogurt Parfait",
        prepTime: 5,
        description: "Layered Greek yogurt with organic honey, gluten-free granola, and fresh sliced bananas.",
        ingredients: ["Greek Yogurt", "Granola", "Bananas", "Honey", "Mint Leaves"],
        instructions: [
          "In a glass or bowl, add a thick layer of Greek yogurt.",
          "Add a layer of granola, followed by sliced bananas and a drizzle of honey.",
          "Repeat the layers and garnish with mint leaves."
        ],
        icon: "FaIceCream"
      }
    ],
    lunch: [
      {
        name: "Mediterranean Chickpea Salad",
        prepTime: 15,
        description: "Crisp cucumber, cherry tomatoes, olives, red onion, and protein-rich chickpeas tossed in a light lemon-herb vinaigrette.",
        ingredients: ["Chickpeas", "Cucumber", "Cherry Tomatoes", "Kalamata Olives", "Red Onion", "Feta Cheese", "Lemon", "Olive Oil"],
        instructions: [
          "Rinse and drain the canned chickpeas.",
          "Chop the cucumber, cherry tomatoes, olives, and red onion.",
          "Combine everything in a large bowl, crumble feta cheese on top.",
          "Whisk olive oil, lemon juice, dried oregano, salt, and pepper, and toss with the salad."
        ],
        icon: "FaSalad"
      },
      {
        name: "Sweet Potato & Black Bean Wrap",
        prepTime: 25,
        description: "Roasted sweet potato cubes, seasoned black beans, and shredded lettuce wrapped in a warm whole-wheat tortilla.",
        ingredients: ["Sweet Potato", "Black Beans", "Whole-Wheat Tortillas", "Lettuce", "Cumin", "Lime"],
        instructions: [
          "Peel and dice the sweet potato; roast at 400°F with olive oil and cumin for 20 minutes.",
          "Warm the black beans in a saucepan with a splash of water and lime juice.",
          "Assemble wraps by placing sweet potato, black beans, and shredded lettuce inside tortillas, then fold tightly."
        ],
        icon: "FaWrap"
      },
      {
        name: "Quinoa Buddah Bowl",
        prepTime: 20,
        description: "Fluffy quinoa topped with steamed broccoli, shredded carrots, edamame, and a creamy sesame tahini dressing.",
        ingredients: ["Quinoa", "Broccoli", "Carrots", "Edamame", "Tahini", "Soy Sauce", "Sesame Seeds"],
        instructions: [
          "Rinse and cook quinoa according to package instructions.",
          "Steam broccoli florets until tender-crisp.",
          "Arrange cooked quinoa, broccoli, shredded carrots, and edamame in a bowl.",
          "Whisk tahini, soy sauce, and a splash of warm water to create a dressing; drizzle over the bowl."
        ],
        icon: "FaBowlFood"
      }
    ],
    dinner: [
      {
        name: "Creamy Coconut Lentil Curry",
        prepTime: 30,
        description: "Rich red lentils cooked in coconut milk, spiced with ginger, garlic, and curry powder, served over basmati rice.",
        ingredients: ["Red Lentils", "Coconut Milk", "Basmati Rice", "Ginger", "Garlic", "Curry Powder", "Spinach"],
        instructions: [
          "Rinse lentils and basmati rice separately. Cook rice in a rice cooker or saucepan.",
          "Sauté minced ginger and garlic in olive oil, then add curry powder.",
          "Stir in lentils, coconut milk, and vegetable broth. Simmer for 20 minutes until lentils are soft.",
          "Stir in baby spinach until wilted, and serve over the hot basmati rice."
        ],
        icon: "FaRice"
      },
      {
        name: "Tuscan Garlic Mushroom Pasta",
        prepTime: 20,
        description: "Al dente penne pasta tossed with sautéed cremini mushrooms, sun-dried tomatoes, and baby spinach in a light garlic cream sauce.",
        ingredients: ["Penne Pasta", "Cremini Mushrooms", "Sun-Dried Tomatoes", "Baby Spinach", "Garlic", "Heavy Cream (or Coconut Cream)", "Parmesan Cheese"],
        instructions: [
          "Boil penne pasta in salted water until al dente.",
          "Sauté sliced mushrooms and minced garlic in olive oil until golden.",
          "Add sliced sun-dried tomatoes and cream; let simmer for 2 minutes.",
          "Toss pasta and spinach into the sauce until the spinach is wilted. Garnish with parmesan cheese."
        ],
        icon: "FaPasta"
      },
      {
        name: "Stuffed Bell Peppers",
        prepTime: 40,
        description: "Vibrant bell peppers stuffed with a savory mixture of brown rice, black beans, corn, salsa, and melted cheddar cheese.",
        ingredients: ["Bell Peppers", "Brown Rice", "Black Beans", "Corn", "Salsa", "Cheddar Cheese", "Cilantro"],
        instructions: [
          "Preheat oven to 375°F. Cut the tops off the bell peppers and remove seeds.",
          "Mix cooked brown rice, black beans, corn, salsa, and cilantro together.",
          "Stuff the mixture into the peppers, place in a baking dish, and cover with foil. Bake for 30 minutes.",
          "Remove foil, sprinkle with cheddar cheese, and bake for another 5 minutes until cheese is melted."
        ],
        icon: "FaPepper"
      }
    ]
  },
  Vegan: {
    breakfast: [
      {
        name: "Berry & Almond Oatmeal Bowl",
        prepTime: 15,
        description: "Warm rolled oats cooked in almond milk, topped with fresh mixed berries, sliced almonds, and a drizzle of maple syrup.",
        ingredients: ["Rolled Oats", "Almond Milk", "Mixed Berries", "Sliced Almonds", "Maple Syrup", "Chia Seeds"],
        instructions: [
          "In a small saucepan, bring almond milk and oats to a simmer.",
          "Cook for 5-8 minutes, stirring frequently, until oats are creamy.",
          "Transfer to a bowl and top with fresh berries, sliced almonds, chia seeds, and maple syrup."
        ],
        icon: "FaBowl"
      },
      {
        name: "Scrambled Tofu Toast",
        prepTime: 15,
        description: "Crumbled firm tofu sautéed with turmeric, nutritional yeast, and green onions, served on crusty whole-grain toast.",
        ingredients: ["Firm Tofu", "Whole-Grain Bread", "Turmeric", "Nutritional Yeast", "Green Onions", "Olive Oil"],
        instructions: [
          "Press tofu to remove excess water, then crumble it into a bowl.",
          "Heat olive oil in a skillet, add crumbled tofu, turmeric, nutritional yeast, salt, and pepper.",
          "Sauté for 5-8 minutes until golden. Stir in chopped green onions.",
          "Serve warm on toasted whole-grain bread."
        ],
        icon: "FaToast"
      }
    ],
    lunch: [
      {
        name: "Mediterranean Chickpea Salad",
        prepTime: 15,
        description: "Crisp cucumber, cherry tomatoes, olives, red onion, and protein-rich chickpeas tossed in a light lemon-herb vinaigrette.",
        ingredients: ["Chickpeas", "Cucumber", "Cherry Tomatoes", "Kalamata Olives", "Red Onion", "Vegan Feta", "Lemon", "Olive Oil"],
        instructions: [
          "Rinse and drain the canned chickpeas.",
          "Chop the cucumber, cherry tomatoes, olives, and red onion.",
          "Combine everything in a large bowl, crumble vegan feta on top.",
          "Whisk olive oil, lemon juice, dried oregano, salt, and pepper, and toss with the salad."
        ],
        icon: "FaSalad"
      },
      {
        name: "Quinoa Buddha Bowl",
        prepTime: 20,
        description: "Fluffy quinoa topped with steamed broccoli, shredded carrots, edamame, and a creamy sesame tahini dressing.",
        ingredients: ["Quinoa", "Broccoli", "Carrots", "Edamame", "Tahini", "Soy Sauce", "Sesame Seeds"],
        instructions: [
          "Rinse and cook quinoa according to package instructions.",
          "Steam broccoli florets until tender-crisp.",
          "Arrange cooked quinoa, broccoli, shredded carrots, and edamame in a bowl.",
          "Whisk tahini, soy sauce, and a splash of warm water to create a dressing; drizzle over the bowl."
        ],
        icon: "FaBowlFood"
      }
    ],
    dinner: [
      {
        name: "Creamy Coconut Lentil Curry",
        prepTime: 30,
        description: "Rich red lentils cooked in coconut milk, spiced with ginger, garlic, and curry powder, served over basmati rice.",
        ingredients: ["Red Lentils", "Coconut Milk", "Basmati Rice", "Ginger", "Garlic", "Curry Powder", "Spinach"],
        instructions: [
          "Rinse lentils and basmati rice separately. Cook rice in a rice cooker or saucepan.",
          "Sauté minced ginger and garlic in olive oil, then add curry powder.",
          "Stir in lentils, coconut milk, and vegetable broth. Simmer for 20 minutes until lentils are soft.",
          "Stir in baby spinach until wilted, and serve over the hot basmati rice."
        ],
        icon: "FaRice"
      },
      {
        name: "Maple-Mustard Glazed Tempeh",
        prepTime: 25,
        description: "Pan-seared tempeh cutlets coated in a sweet and tangy maple-mustard glaze, served with roasted asparagus and quinoa.",
        ingredients: ["Tempeh", "Maple Syrup", "Dijon Mustard", "Asparagus", "Quinoa", "Olive Oil", "Garlic Powder"],
        instructions: [
          "Slice tempeh into thin cutlets.",
          "Whisk maple syrup, Dijon mustard, a splash of water, and garlic powder in a small bowl.",
          "Pan-sear tempeh in olive oil until browned on both sides, then pour glaze over and simmer until sticky.",
          "Serve alongside roasted asparagus and cooked quinoa."
        ],
        icon: "FaLeaf"
      }
    ]
  },
  "Non-Vegetarian": {
    breakfast: [
      {
        name: "Classic Smoked Salmon Bagel",
        prepTime: 10,
        description: "Toasted everything bagel spread with cream cheese, topped with wild-caught smoked salmon, red onions, and capers.",
        ingredients: ["Everything Bagel", "Cream Cheese", "Smoked Salmon", "Red Onion", "Capers", "Dill"],
        instructions: [
          "Toast the bagel halves until golden brown.",
          "Spread a generous layer of cream cheese over both halves.",
          "Top with slices of smoked salmon, thinly sliced red onion, capers, and a pinch of fresh dill."
        ],
        icon: "FaToast"
      },
      {
        name: "Spinach & Bacon Omelette",
        prepTime: 12,
        description: "Fluffy three-egg omelette stuffed with crispy applewood smoked bacon, fresh spinach, and melted Swiss cheese.",
        ingredients: ["Eggs", "Bacon", "Baby Spinach", "Swiss Cheese", "Butter", "Salt & Pepper"],
        instructions: [
          "Cook bacon in a pan until crispy, then chop into pieces.",
          "Whisk eggs with salt and pepper in a bowl.",
          "Melt butter in a pan, pour in eggs, and let set. Add spinach, bacon, and Swiss cheese to one half.",
          "Fold the omelette over the filling and cook for another minute until the cheese melts."
        ],
        icon: "FaEgg"
      }
    ],
    lunch: [
      {
        name: "Grilled Chicken Caesar Salad",
        prepTime: 15,
        description: "Tender grilled chicken breast sliced over crisp romaine lettuce, topped with sourdough croutons, parmesan, and Caesar dressing.",
        ingredients: ["Chicken Breast", "Romaine Lettuce", "Sourdough Croutons", "Parmesan Cheese", "Caesar Dressing", "Garlic Powder"],
        instructions: [
          "Season chicken breast with garlic powder, salt, and pepper; grill for 6 minutes per side.",
          "Let chicken rest, then slice into strips.",
          "In a large bowl, toss chopped romaine lettuce, croutons, and Caesar dressing.",
          "Top with chicken slices and grated parmesan cheese."
        ],
        icon: "FaSalad"
      },
      {
        name: "Turkey & Avocado Club Wrap",
        prepTime: 10,
        description: "Sliced deli turkey breast, crisp bacon, fresh avocado, lettuce, and sliced tomato wrapped in a large spinach tortilla.",
        ingredients: ["Deli Turkey", "Bacon", "Avocado", "Tomato", "Lettuce", "Spinach Tortilla", "Mayonnaise"],
        instructions: [
          "Cook the bacon strip until crisp.",
          "Spread mayonnaise onto the spinach tortilla.",
          "Layer the deli turkey, bacon, avocado slices, tomato slices, and lettuce in the center.",
          "Roll up the wrap tightly, slice diagonally, and serve."
        ],
        icon: "FaWrap"
      }
    ],
    dinner: [
      {
        name: "Pan-Seared Salmon with Asparagus",
        prepTime: 25,
        description: "Crispy-skin Atlantic salmon fillet pan-seared in garlic butter, served with tender roasted asparagus and garlic herb mashed potatoes.",
        ingredients: ["Salmon Fillet", "Asparagus", "Potatoes", "Garlic", "Butter", "Lemon", "Dill"],
        instructions: [
          "Boil diced potatoes until tender, then mash with butter, minced garlic, milk, and salt.",
          "Toss asparagus in olive oil and roast at 400°F for 12 minutes.",
          "Sear salmon skin-side down in a hot pan for 5 minutes, flip, add garlic butter and lemon juice, and spoon over salmon for 3 more minutes."
        ],
        icon: "FaFish"
      },
      {
        name: "Garlic Butter Steak Bites",
        prepTime: 20,
        description: "Tender, juicy sirloin steak cubes seared to medium-rare in rich garlic herb butter, served with roasted broccoli.",
        ingredients: ["Sirloin Steak", "Broccoli", "Garlic", "Butter", "Olive Oil", "Thyme", "Soy Sauce"],
        instructions: [
          "Cut steak into bite-sized cubes and pat dry; season with salt, pepper, and garlic powder.",
          "Chop broccoli and roast or steam until tender.",
          "Heat olive oil in a skillet on high heat. Add steak bites in a single layer and sear for 2 minutes without moving, then flip.",
          "Add butter, minced garlic, and fresh thyme. Cook for 2 more minutes, spooning garlic butter over the steak bites."
        ],
        icon: "FaMeat"
      }
    ]
  }
};

const INGREDIENT_PRICES = {
  "Sourdough Bread": 1.2,
  "Avocado": 1.5,
  "Baby Spinach": 0.8,
  "Cherry Tomatoes": 1.0,
  "Pumpkin Seeds": 0.5,
  "Olive Oil": 0.3,
  "Rolled Oats": 0.5,
  "Almond Milk": 0.6,
  "Mixed Berries": 1.8,
  "Sliced Almonds": 1.0,
  "Maple Syrup": 0.8,
  "Chia Seeds": 0.4,
  "Greek Yogurt": 1.2,
  "Granola": 0.9,
  "Bananas": 0.4,
  "Honey": 0.6,
  "Mint Leaves": 0.2,
  "Chickpeas": 0.7,
  "Cucumber": 0.5,
  "Kalamata Olives": 1.1,
  "Red Onion": 0.3,
  "Feta Cheese": 1.5,
  "Lemon": 0.4,
  "Sweet Potato": 0.8,
  "Black Beans": 0.6,
  "Whole-Wheat Tortillas": 0.8,
  "Lettuce": 0.5,
  "Cumin": 0.1,
  "Lime": 0.3,
  "Quinoa": 1.0,
  "Broccoli": 0.7,
  "Carrots": 0.4,
  "Edamame": 0.9,
  "Tahini": 1.2,
  "Soy Sauce": 0.2,
  "Sesame Seeds": 0.3,
  "Red Lentils": 0.6,
  "Coconut Milk": 0.9,
  "Basmati Rice": 0.5,
  "Ginger": 0.2,
  "Garlic": 0.2,
  "Curry Powder": 0.1,
  "Penne Pasta": 0.6,
  "Cremini Mushrooms": 1.3,
  "Sun-Dried Tomatoes": 1.2,
  "Heavy Cream (or Coconut Cream)": 1.0,
  "Parmesan Cheese": 1.4,
  "Bell Peppers": 1.2,
  "Brown Rice": 0.5,
  "Corn": 0.4,
  "Salsa": 0.7,
  "Cheddar Cheese": 1.2,
  "Cilantro": 0.2,
  "Firm Tofu": 1.1,
  "Whole-Grain Bread": 1.0,
  "Turmeric": 0.1,
  "Nutritional Yeast": 0.6,
  "Green Onions": 0.3,
  "Vegan Feta": 1.8,
  "Tempeh": 1.6,
  "Dijon Mustard": 0.5,
  "Asparagus": 1.8,
  "Garlic Powder": 0.1,
  "Everything Bagel": 0.8,
  "Cream Cheese": 0.9,
  "Smoked Salmon": 3.5,
  "Dill": 0.2,
  "Eggs": 0.9,
  "Bacon": 2.0,
  "Swiss Cheese": 1.3,
  "Butter": 0.4,
  "Salt & Pepper": 0.05,
  "Chicken Breast": 2.5,
  "Romaine Lettuce": 0.6,
  "Sourdough Croutons": 0.7,
  "Caesar Dressing": 0.8,
  "Deli Turkey": 2.0,
  "Spinach Tortilla": 0.9,
  "Mayonnaise": 0.3,
  "Salmon Fillet": 4.5,
  "Potatoes": 0.5,
  "Milk": 0.4,
  "Sirloin Steak": 5.5,
  "Thyme": 0.2
};

const ALLERGY_SUBSTITUTIONS = {
  "Gluten": [
    { original: "Sourdough Bread", alternative: "Gluten-Free Bread", reason: "Gluten Allergy" },
    { original: "Whole-Grain Bread", alternative: "Gluten-Free Bread", reason: "Gluten Allergy" },
    { original: "Everything Bagel", alternative: "Gluten-Free Bagel", reason: "Gluten Allergy" },
    { original: "Penne Pasta", alternative: "Brown Rice Pasta", reason: "Gluten Allergy" },
    { original: "Whole-Wheat Tortillas", alternative: "Corn Tortillas", reason: "Gluten Allergy" },
    { original: "Spinach Tortilla", alternative: "Gluten-Free Tortilla", reason: "Gluten Allergy" },
    { original: "Sourdough Croutons", alternative: "Toasted Sunflower Seeds", reason: "Gluten Allergy" }
  ],
  "Dairy": [
    { original: "Greek Yogurt", alternative: "Coconut Yogurt", reason: "Dairy Restriction" },
    { original: "Feta Cheese", alternative: "Vegan Feta (Almond-based)", reason: "Dairy Restriction" },
    { original: "Cream Cheese", alternative: "Cashew Cream Spread", reason: "Dairy Restriction" },
    { original: "Swiss Cheese", alternative: "Vegan Provolone Style", reason: "Dairy Restriction" },
    { original: "Cheddar Cheese", alternative: "Vegan Cheddar Shreds", reason: "Dairy Restriction" },
    { original: "Parmesan Cheese", alternative: "Nutritional Yeast", reason: "Dairy Restriction" },
    { original: "Heavy Cream (or Coconut Cream)", alternative: "Coconut Cream", reason: "Dairy Restriction" },
    { original: "Butter", alternative: "Olive Oil / Vegan Butter", reason: "Dairy Restriction" },
    { original: "Milk", alternative: "Oat Milk", reason: "Dairy Restriction" }
  ],
  "Nuts": [
    { original: "Sliced Almonds", alternative: "Pumpkin Seeds", reason: "Nut-Free Diet" },
    { original: "Tahini", alternative: "Sunflower Seed Butter", reason: "Nut-Free Diet" },
    { original: "Almond Milk", alternative: "Oat Milk", reason: "Nut-Free Diet" }
  ],
  "Seafood": [
    { original: "Smoked Salmon", alternative: "Tempeh Bacon", reason: "Seafood Allergy" },
    { original: "Salmon Fillet", alternative: "Marinated Firm Tofu", reason: "Seafood Allergy" }
  ]
};

const SMART_INSIGHTS_DATABASE = [
  "Prep ingredients like chopped garlic, onions, and steamed broccoli in bulk on Sunday to shave 10-15 minutes off your daily prep time.",
  "Consider buying dry beans and lentils instead of canned ones; they cost 70% less per serving and have a longer shelf life.",
  "Save leftover veggie scraps (ends of carrots, onions, celery) in a freezer bag to make a delicious homemade vegetable broth for soups and curries.",
  "To extend the freshness of green onions, place their roots down in a glass filled with an inch of water on your windowsill.",
  "Substitute expensive proteins like beef or fresh salmon with canned chickpeas or organic tofu once or twice a week to keep your grocery bill low.",
  "Storing fresh berries with a paper towel in an airtight container absorbs excess moisture, keeping them fresh for up to two weeks.",
  "Buying spinach or broccoli in frozen form preserves all nutritional value, prevents spoilage, and usually costs 40% less.",
  "Drinking a glass of lemon water with your iron-rich spinach or lentils helps boost iron absorption significantly."
];

export function generateMealPlan(preferences) {
  const {
    budget = 40,
    peopleCount = 2,
    dietType = "Vegetarian",
    availableIngredients = [],
    cookingTime = 45,
    allergies = []
  } = preferences;

  // Filter available templates based on diet type
  const dietCategory = MEAL_TEMPLATES[dietType] || MEAL_TEMPLATES.Vegetarian;
  
  // Pick breakfast, lunch, dinner matching cookingTime filter if possible, otherwise pick random
  const filterByTime = (meals) => {
    const matching = meals.filter(m => m.prepTime <= cookingTime);
    if (matching.length > 0) {
      return matching[Math.floor(Math.random() * matching.length)];
    }
    return meals[Math.floor(Math.random() * meals.length)];
  };

  const selectedBreakfast = { ...filterByTime(dietCategory.breakfast) };
  const selectedLunch = { ...filterByTime(dietCategory.lunch) };
  const selectedDinner = { ...filterByTime(dietCategory.dinner) };

  const activeMeals = [selectedBreakfast, selectedLunch, selectedDinner];

  // Process substitutions based on active allergies
  const activeSubs = [];
  const allergyList = Array.isArray(allergies) ? allergies : [];
  
  // Custom ingredients to check for replacements
  activeMeals.forEach(meal => {
    meal.ingredients = meal.ingredients.map(ing => {
      let substitutedIng = ing;
      allergyList.forEach(allergy => {
        const subOptions = ALLERGY_SUBSTITUTIONS[allergy];
        if (subOptions) {
          const matchingSub = subOptions.find(opt => opt.original.toLowerCase() === ing.toLowerCase());
          if (matchingSub) {
            substitutedIng = matchingSub.alternative;
            // Avoid adding duplicates to substitutions card
            if (!activeSubs.some(s => s.original === ing)) {
              activeSubs.push({
                original: ing,
                alternative: matchingSub.alternative,
                reason: matchingSub.reason
              });
            }
          }
        }
      });
      return substitutedIng;
    });
  });

  // Calculate grocery list quantities and estimated cost
  const groceryItemsMap = {};
  let totalBaseCost = 0;

  activeMeals.forEach(meal => {
    meal.ingredients.forEach(ing => {
      // Base unit cost estimation
      const basePrice = INGREDIENT_PRICES[ing] || 1.0;
      // We scale the cost by a baseline factor for portion, plus the number of people
      const portionCost = basePrice * 0.75 * peopleCount;
      totalBaseCost += portionCost;

      // Group in grocery map
      if (groceryItemsMap[ing]) {
        groceryItemsMap[ing].quantity += 1;
      } else {
        // Categorize roughly
        let category = "Pantry";
        const ingLower = ing.toLowerCase();
        if (["spinach", "tomatoes", "avocado", "cucumber", "onion", "lime", "lemon", "lettuce", "broccoli", "carrots", "asparagus", "peppers", "cilantro", "dill", "mint", "potatoes", "bananas", "berries"].some(x => ingLower.includes(x))) {
          category = "Produce";
        } else if (["milk", "cheese", "yogurt", "butter", "cream"].some(x => ingLower.includes(x))) {
          category = "Dairy & Fridge";
        } else if (["salmon", "chicken", "bacon", "turkey", "steak", "tofu", "tempeh", "eggs", "chickpeas", "beans", "lentils", "edamame"].some(x => ingLower.includes(x))) {
          category = "Proteins";
        }

        // Determine a friendly quantity representation
        let qtyText = `${peopleCount} unit(s)`;
        if (["spinach", "lettuce", "salad", "dill", "mint", "thyme", "cilantro"].some(x => ingLower.includes(x))) {
          qtyText = `${peopleCount} handful(s)`;
        } else if (["oil", "syrup", "sauce", "dressing", "cream", "milk", "butter"].some(x => ingLower.includes(x))) {
          qtyText = "As needed";
        } else if (["rice", "quinoa", "pasta", "oats", "seeds", "granola"].some(x => ingLower.includes(x))) {
          qtyText = `${(peopleCount * 100).toFixed(0)}g`;
        }

        groceryItemsMap[ing] = {
          name: ing,
          quantity: qtyText,
          category,
          checked: false
        };
      }
    });
  });

  const groceryList = Object.values(groceryItemsMap);
  const estimatedCost = parseFloat((totalBaseCost + 2.5).toFixed(2)); // add small base fee for oil/spices
  const remainingBudget = parseFloat((budget - estimatedCost).toFixed(2));
  const isOverBudget = estimatedCost > budget;

  // Generate 3 random smart insights, including a budget-focused one if over-budget
  const shuffledInsights = [...SMART_INSIGHTS_DATABASE].sort(() => 0.5 - Math.random());
  const selectedInsights = shuffledInsights.slice(0, 3);
  
  // Highlight an ingredient match
  if (availableIngredients.length > 0) {
    const matchedIng = availableIngredients.find(ai => 
      groceryList.some(gi => gi.name.toLowerCase().includes(ai.toLowerCase()))
    );
    if (matchedIng) {
      selectedInsights.unshift(`Awesome! You already have ${matchedIng} in your kitchen. We've optimized the grocery list to mark this for potential savings.`);
    }
  }

  if (isOverBudget) {
    selectedInsights.unshift(`Your estimated shopping list ($${estimatedCost}) is slightly above your target budget ($${budget}). Try swapping fresh salmon/steak for tofu or canned chickpeas, or shop store-brand staples to save up to 25%.`);
  } else {
    selectedInsights.unshift(`Great job! Your current meal plan is $${remainingBudget} under your target budget. You can save this surplus or upgrade to organic ingredients.`);
  }

  // Ensure unique insights list (capped at 4)
  const uniqueInsights = Array.from(new Set(selectedInsights)).slice(0, 4);

  return {
    meals: {
      breakfast: selectedBreakfast,
      lunch: selectedLunch,
      dinner: selectedDinner
    },
    groceryList,
    substitutions: activeSubs,
    budgetAnalysis: {
      targetBudget: parseFloat(budget),
      estimatedCost,
      remainingBudget,
      isOverBudget,
      percent: Math.min(Math.round((estimatedCost / budget) * 100), 150)
    },
    insights: uniqueInsights
  };
}
