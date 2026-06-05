export type MenuItem = {
  name: string;
  price: string;
  description?: string;
};

export type MenuCategory = {
  title: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    title: "BREAKFAST",
    items: [
      { name: "English Breakfast", price: "₦16,000", description: "Choice of eggs (omelette, scrambled, poached), sausages, French toast, baked beans, bacon, tea/coffee" },
      { name: "American Breakfast", price: "₦19,250", description: "Eggs (omelette, scrambled, poached), beef fillet, sausages, hash browns, toast, mushrooms, pancakes & jam, tea/coffee" },
      { name: "African Breakfast", price: "₦15,000", description: "Yam, plantain, sweet potatoes served with pap, oats, custard, or cornflakes" }
    ]
  },
  {
    title: "STARTERS",
    items: [
      { name: "Chicken Wings (8 pcs)", price: "₦10,000", description: "Choice of plain, spicy, BBQ, honey glazed, or buffalo" }
    ]
  },
  {
    title: "SALADS",
    items: [
      { name: "Green Caesar Salad", price: "₦7,500" },
      { name: "Chef Special Salad", price: "₦7,500" }
    ]
  },
  {
    title: "RICE DISHES",
    items: [
      { name: "Seafood Rice", price: "₦20,000" },
      { name: "Jambalaya Rice", price: "₦12,000" },
      { name: "Chinese Stir-Fried Rice", price: "₦8,000" },
      { name: "Coconut Rice", price: "₦10,000" },
      { name: "Beef Stir Fried Rice", price: "₦12,000" },
      { name: "D/D Signature Rice", price: "₦11,000" },
      { name: "Native Rice", price: "₦10,000" },
      { name: "White Rice, Stew & Beef", price: "₦13,000" }
    ]
  },
  {
    title: "NIGERIAN DISHES",
    items: [
      { name: "Fish Pepper Soup", price: "₦10,000" },
      { name: "Goat Meat Pepper Soup", price: "₦10,000" },
      { name: "Chicken Pepper Soup", price: "₦10,000" },
      { name: "Gizdodo", price: "₦8,000" },
      { name: "Farm House", price: "₦12,000" }
    ]
  },
  {
    title: "SOUPS (Swallow Included)",
    items: [
      { name: "Seafood Okro", price: "₦30,000" },
      { name: "Egusi", price: "₦11,000" },
      { name: "Vegetable", price: "₦12,000" },
      { name: "Bitter Leaf", price: "₦11,000" },
      { name: "Oha", price: "₦11,000" },
      { name: "Okro", price: "₦11,000" },
      { name: "Ogbono", price: "₦11,000" },
      { name: "Afang", price: "₦12,000" }
    ]
  },
  {
    title: "PASTA",
    items: [
      { name: "Penne Arrabbiata", price: "₦8,000" },
      { name: "Penne Alfredo", price: "₦10,000" },
      { name: "Spaghetti Bolognese", price: "₦10,000" },
      { name: "Jambalaya Spaghetti", price: "₦12,500" },
      { name: "Seafood Spaghetti", price: "₦20,000" }
    ]
  },
  {
    title: "FAST FOOD / SANDWICHES",
    items: [
      { name: "Club Sandwich", price: "₦8,000" },
      { name: "Beef Burger", price: "₦7,000" },
      { name: "Crispy Chicken Burger", price: "₦9,000" },
      { name: "Beef Shawarma + Sausage", price: "₦9,000" },
      { name: "Chicken Shawarma", price: "₦9,000" }
    ]
  },
  {
    title: "PROTEIN / GRILLS",
    items: [
      { name: "Peppered Chicken", price: "₦10,000" },
      { name: "Peppered Turkey", price: "₦12,000" },
      { name: "Peppered Gizzard", price: "₦10,000" },
      { name: "Pepper Beef", price: "₦8,000" },
      { name: "Pepper Goat Meat", price: "₦10,250" },
      { name: "Beef Kebab", price: "₦7,000" }
    ]
  },
  {
    title: "SEAFOOD / GRILL",
    items: [
      { name: "Hot Chili Prawns", price: "₦15,000" },
      { name: "Full Grilled Fish", price: "₦15,000" },
      { name: "Peppered Croaker Fish", price: "₦10,000" },
      { name: "Peppered Catfish", price: "₦10,000" }
    ]
  },
  {
    title: "NOODLES",
    items: [
      { name: "Singapore Noodles", price: "₦9,000" },
      { name: "Nigerian Noodles", price: "₦6,000" }
    ]
  },
  {
    title: "SIDES",
    items: [
      { name: "Plantain", price: "₦4,000" },
      { name: "Yam Chips", price: "₦4,000" },
      { name: "Steamed Rice", price: "₦5,000" },
      { name: "Jollof Rice", price: "₦5,000" },
      { name: "Fried Rice", price: "₦5,000" },
      { name: "French Fries", price: "₦4,200" }
    ]
  },
  {
    title: "MOCKTAILS & SPECIAL DRINKS",
    items: [
      { name: "Chapman", price: "₦5,000" },
      { name: "Double D Delight", price: "₦5,000" },
      { name: "Lemonade", price: "₦5,000" },
      { name: "Mint Lemonade", price: "₦5,000" }
    ]
  },
  {
    title: "COCKTAILS",
    items: [
      { name: "Mojito", price: "₦10,000" },
      { name: "Long Island Ice Tea", price: "₦10,000" },
      { name: "Tequila Sunrise", price: "₦10,000" },
      { name: "Sex on the Beach", price: "₦10,000" }
    ]
  },
  {
    title: "DRINKS",
    items: [
      { name: "Soft Drinks", price: "₦1,200" },
      { name: "Malt", price: "₦1,500" },
      { name: "Yoghurt", price: "₦5,000" },
      { name: "Red Bull", price: "₦2,750" },
      { name: "Power Horse", price: "₦2,750" },
      { name: "Black Bullet", price: "₦3,250" }
    ]
  },
  {
    title: "BEERS",
    items: [
      { name: "Trophy", price: "₦2,250" },
      { name: "Hero", price: "₦2,250" },
      { name: "Orijin Beer", price: "₦2,250" },
      { name: "Budweiser", price: "₦2,500" },
      { name: "Heineken", price: "₦3,250" },
      { name: "Stout", price: "₦2,750" },
      { name: "Desperado", price: "₦2,750" }
    ]
  },
  {
    title: "RED WINE",
    items: [
      { name: "Sweet Lips", price: "₦20,250" },
      { name: "Four Cousins", price: "₦19,250" },
      { name: "Drostdy Hof", price: "₦20,250" },
      { name: "4th Street Red", price: "₦17,000" },
      { name: "Escudo Rojo Sweet Red", price: "₦38,000" },
      { name: "Carlo Rossi Sweet Red", price: "₦25,250" },
      { name: "Carlo Rossi Red", price: "₦26,000" }
    ]
  },
  {
    title: "WHITE WINE",
    items: [
      { name: "Four Cousins", price: "₦19,250" },
      { name: "Drostdy Hof", price: "₦20,250" },
      { name: "4th Street White", price: "₦17,250" },
      { name: "Sweet Lips White", price: "₦17,250" },
      { name: "Carlo Rossi", price: "₦20,250" }
    ]
  },
  {
    title: "NON-ALCOHOLIC WINE",
    items: [
      { name: "Veleta", price: "₦15,250" },
      { name: "Charndor", price: "₦15,250" }
    ]
  },
  {
    title: "SPIRITS",
    items: [
      { name: "Hennessy XO", price: "₦970,250" },
      { name: "Hennessy VSOP", price: "₦250,250" },
      { name: "Remy Martin VSOP", price: "₦250,250" },
      { name: "Hennessy VS", price: "₦150,250" },
      { name: "Jameson Black Barrel", price: "₦70,250" },
      { name: "Black Label", price: "₦52,000 | Tot: ₦2,600" },
      { name: "Jameson Original", price: "₦50,250" },
      { name: "Absolut Vodka", price: "₦40,250 | Tot: ₦3,000" },
      { name: "Tequila Olmeca", price: "₦40,250 | Tot: ₦3,000" },
      { name: "Jack Daniels", price: "₦40,000" },
      { name: "Tequila Camino", price: "₦35,250 | Tot: ₦2,500" },
      { name: "Gordon’s Gin", price: "₦25,000 | Tot: ₦3,000" },
      { name: "Bacardi Rum", price: "₦25,000" },
      { name: "Flirt Vodka", price: "₦25,000" },
      { name: "Orijin Bitters", price: "₦3,000" }
    ]
  }
];
