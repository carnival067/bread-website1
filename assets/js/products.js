window.BREADCO_CATEGORIES = [
  {
    slug: "sourdough",
    name: "Artisan Sourdough & Specialty Breads",
    shortName: "Sourdough",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=82",
    description: "Slow-fermented sourdoughs and specialty loaves built for premium menus."
  },
  {
    slug: "traditional",
    name: "Traditional Artisan Breads",
    shortName: "Traditional",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=82",
    description: "Classic artisan formats for table service, sandwiches, and breakfast programs."
  },
  {
    slug: "catering-tins",
    name: "Catering Tins",
    shortName: "Catering Tins",
    image: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=82",
    description: "Large-format tins made for kitchens, caterers, and consistent slicing."
  },
  {
    slug: "non-sourdough",
    name: "Non-Sourdough Breads",
    shortName: "Non-Sourdough",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1200&q=82",
    description: "Reliable daily breads and focaccia for broad food-service needs."
  },
  {
    slug: "rolls-buns",
    name: "Buns, Rolls & Sliders",
    shortName: "Buns & Rolls",
    image: "https://images.unsplash.com/photo-1612198790700-0ff08cb726e5?auto=format&fit=crop&w=1200&q=82",
    description: "Burger buns, dinner rolls, sliders, hot dog rolls, and service-ready formats."
  },
  {
    slug: "sweets",
    name: "Sweets & Donuts",
    shortName: "Sweets",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=82",
    description: "Cafe-friendly sweets and donuts for counters, events, and catering."
  }
];

const imageByCategory = {
  sourdough: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  traditional: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80",
  "catering-tins": "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=900&q=80",
  "non-sourdough": "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=900&q=80",
  "rolls-buns": "https://images.unsplash.com/photo-1612198790700-0ff08cb726e5?auto=format&fit=crop&w=900&q=80",
  sweets: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80"
};

const descriptions = {
  ciabatta: "Rustic Italian-style ciabatta with a crisp crust and open, airy interior. Excellent for paninis, dipping, table service, and premium sandwiches.",
  sourdough: "A slow-fermented artisan sourdough with a developed crust, balanced flavour, and dependable crumb for busy commercial kitchens.",
  grains: "A hearty grain sourdough with rich texture and a nutty finish. Perfect for premium sandwiches, brunch plates, and health-focused menus.",
  rye: "A deeper rye-style loaf with robust flavour, ideal for deli sandwiches, toast service, grazing boards, and savoury pairings.",
  olive: "A savoury specialty sourdough with olive character and artisan texture. Suited to restaurants, antipasto menus, and premium cafe service.",
  fruit: "A generous fruit sourdough with a fragrant finish. Ideal for breakfast boards, toasted service, cafe counters, and seasonal menus.",
  seeded: "A textured specialty sourdough with wholesome character and strong menu versatility for cafes, restaurants, and grocers.",
  traditional: "A dependable artisan bread format with a golden crust and soft crumb, suited to everyday wholesale service and kitchen prep.",
  baguette: "A crusty artisan baguette with a light interior. Built for table bread, sandwiches, catering platters, and restaurant service.",
  tin: "A large-format catering tin designed for consistent slicing, efficient prep, and reliable wholesale service.",
  square: "A classic square loaf made for sandwiches, toast, catering prep, and everyday food-service programs.",
  focaccia: "Soft, flavourful focaccia with an artisan texture. Ideal for catering, sharing boards, sandwiches, and food-service menus.",
  brioche: "Soft, buttery brioche with a light golden finish. Perfect for burgers, sliders, cafes, catering, and premium food-service menus.",
  bun: "A soft service-ready bun with reliable structure for burgers, rolls, catering, and high-volume food-service use.",
  roll: "A versatile roll format with consistent sizing for catering, lunch service, events, and cafe menus.",
  donut: "Classic bakery-style donuts with a soft bite and rich finish. Great for cafes, events, clubs, and catering."
};

function product(category, name, weight, useCase, descriptionKey, featured = false) {
  const categoryMeta = window.BREADCO_CATEGORIES.find((item) => item.slug === category);
  return {
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    category,
    categoryName: categoryMeta.name,
    name,
    weight,
    useCase,
    description: descriptions[descriptionKey],
    image: imageByCategory[category],
    featured
  };
}

window.BREADCO_PRODUCTS = [
  product("sourdough", "Artisan Italian Ciabatta", "650g", "Paninis, table bread, sandwiches", "ciabatta", true),
  product("sourdough", "Italian Ciabatta Rolls", "150g", "Cafe rolls, paninis, catering", "ciabatta"),
  product("sourdough", "Italian Ciabatta Bite", "50g", "Canapes, tastings, grazing boards", "ciabatta"),
  product("sourdough", "White Sourdough Loaf", "650g", "Toast service, sandwiches, brunch", "sourdough", true),
  product("sourdough", "White Sourdough COB", "680g", "Table bread, retail display, deli service", "sourdough"),
  product("sourdough", "White Sourdough Loaf", "1300g", "High-volume slicing, catering prep", "sourdough"),
  product("sourdough", "Seven Grains Sourdough Loaf", "650g", "Premium sandwiches, brunch, health menus", "grains", true),
  product("sourdough", "Seven Grains Sourdough Loaf", "1300g", "Large-format slicing, cafes, grocers", "grains"),
  product("sourdough", "Seven Grains Sourdough COB", "680g", "Table bread, display, grazing boards", "grains"),
  product("sourdough", "Wholemeal Sourdough Loaf", "650g", "Breakfast menus, sandwiches, grocers", "seeded"),
  product("sourdough", "Walnut Rye Sourdough Loaf", "650g", "Cheese boards, deli menus, restaurants", "rye"),
  product("sourdough", "Dark Rye Sourdough Loaf", "650g", "Deli sandwiches, toast, savoury menus", "rye"),
  product("sourdough", "Dark Rye Sourdough Loaf", "1300g", "High-volume deli slicing", "rye"),
  product("sourdough", "Dark Rye Sourdough COB", "680g", "Retail display, table bread, boards", "rye"),
  product("sourdough", "Olive Sourdough Loaf", "650g", "Antipasto, restaurants, table bread", "olive"),
  product("sourdough", "Olive Sourdough Baguette", "500g", "Grazing boards, table service, catering", "olive"),
  product("sourdough", "Fruit Loaf Sourdough", "900g", "Breakfast service, cafe counters, toast", "fruit"),
  product("sourdough", "Chia Seed Sourdough Loaf", "650g", "Health menus, cafes, premium sandwiches", "seeded"),
  product("sourdough", "Quinoa Sourdough Loaf", "650g", "Health menus, brunch, grocers", "seeded"),
  product("traditional", "Pasta Dura", "750g", "Traditional service, sandwiches, toast", "traditional"),
  product("traditional", "White Vienna", "750g", "Catering, slicing, everyday service", "traditional"),
  product("traditional", "Rustic Baguette", "360g", "Table bread, sandwiches, restaurant service", "baguette", true),
  product("traditional", "Half Rustic Baguette", "180g", "Single-serve tables, lunch menus, catering", "baguette"),
  product("catering-tins", "White Catering Tin", "1.4kg", "Consistent slicing, sandwiches, catering", "tin"),
  product("catering-tins", "Seven Grain Catering Tin", "1.4kg", "Premium slicing, catering, brunch", "tin"),
  product("catering-tins", "Dark Rye Catering Tin", "1.4kg", "Deli slicing, catering, savoury menus", "tin"),
  product("non-sourdough", "White Square Bread", "680g", "Sandwiches, toast, daily service", "square"),
  product("non-sourdough", "Wholemeal Square Bread", "680g", "Sandwiches, toast, school catering", "square"),
  product("non-sourdough", "Multigrain Square Bread", "680g", "Healthy sandwiches, toast service", "square"),
  product("non-sourdough", "Large Square White", "900g", "High-volume sandwiches and toast", "square"),
  product("non-sourdough", "Large Square Wholemeal", "900g", "High-volume wholemeal slicing", "square"),
  product("non-sourdough", "Large Square Multigrain", "900g", "High-volume multigrain slicing", "square"),
  product("non-sourdough", "Large Square Dark Rye", "900g", "Deli menus, savoury sandwiches", "square"),
  product("non-sourdough", "Focaccia Slab", "1.1kg", "Catering, sharing boards, sandwiches", "focaccia", true),
  product("non-sourdough", "Focaccia Square", "1.7kg", "Food service, cutting portions, events", "focaccia"),
  product("rolls-buns", "Brioche Bun", "25g", "Sliders, canapes, mini burgers", "brioche"),
  product("rolls-buns", "Brioche Bun Pack of 4", "100g", "Retail packs, cafes, burger menus", "brioche"),
  product("rolls-buns", "Brioche Bun", "90g", "Premium burgers, cafes, catering", "brioche", true),
  product("rolls-buns", "Milk Bun", "90g", "Soft burgers, breakfast rolls, cafes", "bun"),
  product("rolls-buns", "Milk Bun Loaf", "1kg", "Slicing, toast, food-service prep", "bun"),
  product("rolls-buns", "Round Rolls 6 Pack", "500g", "Catering, clubs, school service", "roll"),
  product("rolls-buns", "Hot Dog Rolls 6 Pack", "500g", "Events, clubs, school canteens", "roll"),
  product("rolls-buns", "White Dinner Rolls", "45g", "Table service, catering, events", "roll"),
  product("rolls-buns", "Wholemeal Dinner Rolls", "45g", "Table service, catering, schools", "roll"),
  product("rolls-buns", "Multigrain Dinner Rolls", "45g", "Table service, catering, health menus", "roll"),
  product("rolls-buns", "Burger Bun White", "100g", "Burger menus, cafes, clubs", "bun", true),
  product("rolls-buns", "Burger Bun Wholemeal", "100g", "Wholemeal burger menus, catering", "bun"),
  product("rolls-buns", "Burger Bun Multigrain", "100g", "Premium burgers, health-led menus", "bun"),
  product("rolls-buns", "Turkish Rolls", "160g", "Cafe sandwiches, grills, catering", "roll"),
  product("rolls-buns", "Hot Dog Rolls", "100g", "Hot dogs, clubs, events, schools", "roll"),
  product("rolls-buns", "French Rolls", "120g", "Lunch service, cafes, catering", "roll"),
  product("rolls-buns", "Knot Rolls", "100g", "Dinner service, table bread, events", "roll"),
  product("rolls-buns", "Ciabatta Rolls", "140g", "Paninis, sandwiches, cafe service", "ciabatta"),
  product("rolls-buns", "Classic Slider", "45g", "Sliders, grazing menus, catering", "bun"),
  product("sweets", "Italian Donuts Large", "120g", "Cafe counters, events, clubs", "donut", true),
  product("sweets", "Italian Donuts Small", "80g", "Morning tea, catering, events", "donut"),
  product("sweets", "Jam Donuts", "Contact for weight", "Cafe counters, schools, clubs", "donut"),
  product("sweets", "Chocolate Donuts", "Contact for weight", "Cafe counters, catering, events", "donut")
];
