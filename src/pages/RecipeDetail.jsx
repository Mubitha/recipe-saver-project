import React from "react";
import { useParams, Link } from "react-router-dom";
import "./RecipeDetail.css";

const recipeDetails = {
  /* --- CAKES --- */
  "chocolate-cake": {
    name: "Chocolate Cake",
    image: "/uploads/cakes/Chocolate_cake.jpg",
    ingredients: [
      "2 cups all-purpose flour",
      "1 cup sugar",
      "1/2 cup cocoa powder",
      "1 tsp baking powder",
      "1 tsp baking soda",
      "2 eggs",
      "1 cup milk",
      "1/2 cup oil",
      "1 tsp vanilla extract"
    ],
    steps: [
      "Preheat oven to 180°C (350°F).",
      "Mix dry ingredients (flour, cocoa, sugar, baking powder, baking soda).",
      "Add eggs, milk, oil and vanilla; beat until smooth.",
      "Pour batter into greased pan and bake 30–35 minutes.",
      "Cool, slice and optionally frost."
    ],
    history: "Became common in the 19th century as cocoa became widely available; now a global birthday classic.",
    famous: "Rich, moist texture and deep chocolate flavour — party favourite."
  },

  "black-forest-cake": {
    name: "Black Forest Cake",
    image: "/uploads/cakes/Blackforest_cake.JPG",
    ingredients: [
      "Chocolate sponge layers",
      "Whipped cream",
      "Cherry compote",
      "Kirsch or sugar syrup",
      "Chocolate shavings"
    ],
    steps: [
      "Bake chocolate sponge layers.",
      "Soak each layer lightly with syrup or kirsch.",
      "Layer with whipped cream and cherries.",
      "Top with cream, cherries and chocolate shavings."
    ],
    history: "Originated in Germany’s Black Forest region; traditionally uses cherry liqueur.",
    famous: "Classic layered dessert known for cherries + chocolate + cream."
  },

  "red-velvet-cake": {
    name: "Red Velvet Cake",
    image: "/uploads/cakes/Redvelvet_cake.jpeg",
    ingredients: [
      "2 cups flour",
      "1 cup sugar",
      "2 tbsp cocoa powder",
      "1 tsp baking soda",
      "2 eggs",
      "1 cup buttermilk",
      "2 tbsp red food colouring",
      "1 tsp white vinegar",
      "Cream cheese frosting"
    ],
    steps: [
      "Preheat oven to 175°C (347°F).",
      "Mix dry ingredients; combine wet ingredients including buttermilk and food colouring.",
      "Fold dry into wet, bake 30–35 minutes.",
      "Cool and frost with cream cheese frosting."
    ],
    history: "American-influenced cake that became trendy worldwide for its striking red crumb and cream cheese frosting.",
    famous: "Known for soft crumb and tangy cream cheese frosting."
  },

  "vanilla-cake": {
    name: "Vanilla Cake",
    image: "/uploads/cakes/Vanilla_cake.jpeg",
    ingredients: [
      "2 cups all-purpose flour",
      "1 cup sugar",
      "1/2 cup butter",
      "1 cup milk",
      "2 eggs",
      "2 tsp vanilla extract",
      "1 tsp baking powder"
    ],
    steps: [
      "Preheat oven to 180°C (350°F).",
      "Cream butter and sugar, add eggs then vanilla.",
      "Fold in dry ingredients alternately with milk.",
      "Bake 30–35 minutes and cool."
    ],
    history: "A simple classic — the foundation of many layered and celebration cakes.",
    famous: "Versatile and light-flavoured — a party staple."
  },

  "butterscotch-cake": {
    name: "Butterscotch Cake",
    image: "/uploads/cakes/Butterscotch_cake.jpg",
    ingredients: [
      "2 cups flour",
      "1 cup brown sugar",
      "1/2 cup butter",
      "1 cup milk",
      "2 eggs",
      "1 tsp baking powder",
      "1/4 cup caramel or butterscotch sauce"
    ],
    steps: [
      "Preheat oven to 180°C.",
      "Cream butter and brown sugar, add eggs.",
      "Mix in milk and flour with baking powder.",
      "Stir in butterscotch sauce and bake for ~35 minutes."
    ],
    history: "Butterscotch flavours adapted from caramel traditions to create a nutty, caramel-y cake.",
    famous: "Loved for its caramel notes and crunchy toppings."
  },

  /* --- PUDDINGS --- */
  "bread-pudding": {
    name: "Bread Pudding",
    image: "/uploads/pudding/bread_pudding.jpeg",
    ingredients: [
      "4 cups bread cubes (day-old bread works best)",
      "2 cups milk",
      "3 eggs",
      "1/2 cup sugar",
      "1 tsp vanilla extract",
      "1/4 cup raisins (optional)"
    ],
    steps: [
      "Preheat oven to 175°C.",
      "Whisk eggs, milk, sugar and vanilla.",
      "Stir in bread cubes and raisins; let soak a few minutes.",
      "Bake in greased dish for 35–45 minutes until set."
    ],
    history: "A thrifty, comforting dessert created to use stale bread — now a classic.",
    famous: "Warm, custardy texture; often served with caramel sauce or cream."
  },

  "caramel-custard": {
    name: "Caramel Custard",
    image: "/uploads/pudding/caramel_custard.jpg",
    ingredients: [
      "2 cups milk",
      "3 eggs",
      "1/2 cup sugar",
      "1 tsp vanilla extract",
      "1/2 cup sugar (for caramel)"
    ],
    steps: [
      "Make caramel by melting sugar until golden and pour into ramekins.",
      "Whisk eggs, milk, sugar and vanilla; pour over caramel.",
      "Bake in water bath at 160°C for 30–35 minutes until set."
    ],
    history: "Adapted from European custards; popular in Goa and Kerala via Portuguese influence.",
    famous: "Silky custard with caramel top — restaurant favourite."
  },

  "tapioca-pudding": {
    name: "Tapioca Pudding",
    image: "/uploads/pudding/Tapioca_Pudding.jpg",
    ingredients: [
      "1/2 cup tapioca pearls",
      "3 cups milk",
      "1/2 cup sugar",
      "1 tsp vanilla or cardamom"
    ],
    steps: [
      "Soak tapioca pearls if required, then simmer in milk until translucent.",
      "Add sugar and flavouring and stir until thick.",
      "Chill and serve."
    ],
    history: "Made from sabudana (tapioca pearls), used in many Indian puddings and festival dishes.",
    famous: "Comforting, slightly chewy dessert popular in many regions."
  },

  "mango-pudding": {
    name: "Mango Pudding",
    image: "/uploads/pudding/mango_pudding.jpg",
    ingredients: [
      "1 cup mango pulp",
      "1 cup milk or cream",
      "1/2 cup sugar",
      "2 tbsp gelatin (or agar-agar)"
    ],
    steps: [
      "Bloom gelatin in warm water; mix milk, sugar and mango pulp.",
      "Stir in gelatin, pour into molds and chill until set."
    ],
    history: "Modern chilled dessert celebrating tropical mango season; popular in cafes and restaurants.",
    famous: "Refreshing, fruity dessert — loved in mango season."
  },

  "chocolate-pudding": {
    name: "Chocolate Pudding",
    image: "/uploads/pudding/chocolate_pudding.jpeg",
    ingredients: [
      "2 cups milk",
      "1/2 cup sugar",
      "3 tbsp cocoa powder",
      "3 tbsp cornstarch",
      "1 tsp vanilla extract"
    ],
    steps: [
      "Whisk cocoa, sugar and cornstarch; add milk gradually.",
      "Cook on medium heat until thick, then add vanilla.",
      "Pour into bowls and chill."
    ],
    history: "A 20th-century classic custard-style dessert; quick and rich.",
    famous: "Creamy chocolate comfort food for all ages."
  },

  /* --- SWEETS --- */
  "halwa": {
    name: "Halwa",
    image: "/uploads/sweets/halwa.jpg",
    ingredients: [
      "1 cup semolina (rava)",
      "1/4 cup ghee",
      "1 cup sugar",
      "2 cups water",
      "Cashews and raisins"
    ],
    steps: [
      "Roast semolina in ghee until fragrant.",
      "Add boiling water carefully and stir to avoid lumps.",
      "Add sugar and cook until thick; garnish with nuts."
    ],
    history: "Ancient Middle Eastern dish adapted across India into many regional halwas.",
    famous: "Festival sweet, temple offerings and prasadam."
  },

  "gulab-jamun": {
    name: "Gulab Jamun",
    image: "/uploads/sweets/gulab_jamun.jpg",
    ingredients: [
      "Khoya or milk powder base",
      "2 tbsp flour",
      "Oil/ghee for frying",
      "Sugar syrup flavored with cardamom and rose"
    ],
    steps: [
      "Make soft dough balls from khoya/powder.",
      "Deep fry until brown, then soak in hot sugar syrup."
    ],
    history: "Derived from Persian/Turkish sweets, integrated into Indian festive cuisine.",
    famous: "Classic syrup-soaked sweet served at weddings and festivals."
  },

  "rasagulla": {
    name: "Rasgulla",
    image: "/uploads/sweets/rasagulla.jpg",
    ingredients: [
      "Chenna (curdled milk solids)",
      "Sugar syrup",
      "Cardamom"
    ],
    steps: [
      "Make soft chenna, knead to smooth.",
      "Shape into balls and boil in light sugar syrup until doubled in size."
    ],
    history: "Traditional Bengali sweet with contested origin between Odisha and Bengal.",
    famous: "Soft, spongy syrupy sweet — party favourite."
  },

  "laddu": {
    name: "Laddu",
    image: "/uploads/sweets/laddu.jpeg",
    ingredients: [
      "Roasted besan (gram flour)",
      "Ghee",
      "Sugar",
      "Cardamom and nuts"
    ],
    steps: [
      "Roast besan in ghee until fragrant.",
      "Mix in sugar and shape into round balls while warm."
    ],
    history: "One of India’s oldest sweets; used in rituals and celebrations.",
    famous: "Staple festive sweet across India."
  },

  "peda": {
    name: "Peda",
    image: "/uploads/sweets/peda.jpeg",
    ingredients: [
      "Khoya (reduced milk solids)",
      "Sugar",
      "Cardamom",
      "Saffron (optional)"
    ],
    steps: [
      "Cook khoya with sugar until thick.",
      "Flatten and shape into small discs; garnish with pistachio."
    ],
    history: "Associated strongly with Mathura and devotional offerings.",
    famous: "Often gifted and served at temples and festivals."
  },

  /* --- SNACKS --- */
  "samosa": {
    name: "Samosa",
    image: "/uploads/snacks/samosa.jpeg",
    ingredients: [
      "All-purpose flour for dough",
      "Potato filling with peas and spices",
      "Oil for deep-frying"
    ],
    steps: [
      "Prepare dough and rest.",
      "Cook potato-pea filling with spices.",
      "Roll dough, fill, fold into triangle pockets and deep fry until golden."
    ],
    history: "Rooted in Middle Eastern samosa traditions, adapted into Indian tea-time culture.",
    famous: "Most-loved street snack across India."
  },

  "paneer-pakora": {
    name: "Paneer Pakora",
    image: "/uploads/snacks/paneer_pakora.jpg",
    ingredients: [
      "Paneer cubes",
      "Besan (gram flour)",
      "Spices (turmeric, chili)",
      "Oil for frying"
    ],
    steps: [
      "Prepare spiced besan batter.",
      "Coat paneer cubes and deep fry until crispy.",
      "Serve hot with chutney."
    ],
    history: "Pakora is a popular Indian fritter — paneer version is a rich variant.",
    famous: "Popular monsoon snack and party starter."
  },

  "nacho-cheese": {
    name: "Nacho Cheese",
    image: "/uploads/snacks/Nacho_Cheese.jpg",
    ingredients: [
      "Tortilla chips",
      "Cheddar or processed cheese",
      "Butter and flour (for roux)",
      "Milk"
    ],
    steps: [
      "Make a roux with butter + flour, add milk then cheese to form dip.",
      "Pour over chips or serve on side for dipping."
    ],
    history: "Mexican origin snack adapted globally with a cheesy dip.",
    famous: "Cinema & party favourite."
  },

  "pani-puri": {
    name: "Pani Puri",
    image: "/uploads/snacks/pani_puri.jpg",
    ingredients: [
      "Puris (hollow round shells)",
      "Spiced tamarind chutney",
      "Mint-coriander water (pani)",
      "Potato-chickpea filling"
    ],
    steps: [
      "Prepare filling and sweet-tangy pani.",
      "Crack puri, add filling and pour in pani to serve immediately."
    ],
    history: "Street-food favourite with regional names (golgappa, pani puri).",
    famous: "Bursting flavour in a single bite; hugely popular street snack."
  },

  "spring-rolls": {
    name: "Spring Rolls",
    image: "/uploads/snacks/spring_rolls.jpeg",
    ingredients: [
      "Spring roll sheets",
      "Mixed vegetable filling (cabbage, carrots, onions)",
      "Soy sauce and seasoning",
      "Oil for frying"
    ],
    steps: [
      "Stir-fry filling with seasonings; cool.",
      "Wrap in spring roll sheets, seal, and deep fry until golden."
    ],
    history: "Chinese origin, adopted widely in Indo-Chinese cuisine.",
    famous: "Crispy appetizer served at parties and cafes."
  },

  /* --- DESSERTS --- */
  "brownie": {
    name: "Brownie",
    image: "/uploads/desserts/brownie.jpg",
    ingredients: [
      "1 cup butter",
      "2 cups sugar",
      "4 eggs",
      "1 cup cocoa powder",
      "1 cup flour",
      "1 tsp vanilla"
    ],
    steps: [
      "Preheat oven to 175°C.",
      "Melt butter and mix with sugar and eggs.",
      "Add cocoa and flour, bake 25–30 minutes until fudgy."
    ],
    history: "American origin; dense, chocolatey squares popular worldwide.",
    famous: "Served warm with ice cream for contrast."
  },

  "mousse": {
    name: "Chocolate Mousse",
    image: "/uploads/desserts/mousse.jpeg",
    ingredients: [
      "200g dark chocolate",
      "1 cup whipped cream",
      "2 tbsp sugar"
    ],
    steps: [
      "Melt chocolate and cool slightly.",
      "Fold into whipped cream and sugar, chill until set."
    ],
    history: "French origin dessert — light and airy chocolate delight.",
    famous: "Elegant dessert served in restaurants and cafes."
  },

  "tiramisu": {
    name: "Tiramisu",
    image: "/uploads/desserts/tiramisu.jpeg",
    ingredients: [
      "Ladyfingers",
      "Strong coffee",
      "Mascarpone",
      "Whipped cream",
      "Cocoa powder"
    ],
    steps: [
      "Dip ladyfingers in coffee and layer with mascarpone cream.",
      "Repeat layers and chill for several hours; dust with cocoa before serving."
    ],
    history: "Italian classic created in the Veneto region; name means 'pick me up'.",
    famous: "Coffee-soaked layered dessert — cafe favourite."
  },

  "custard-fruits": {
    name: "Custard with Fruits",
    image: "/uploads/desserts/custard_fruits.jpg",
    ingredients: [
      "Custard powder",
      "Milk",
      "Sugar",
      "Mixed seasonal fruits"
    ],
    steps: [
      "Cook custard powder with milk and sugar until thick.",
      "Cool and fold in chopped fruits; chill before serving."
    ],
    history: "Easy household dessert popular at parties and festivals.",
    famous: "Simple, creamy and fruity — loved by kids."
  },

  "ice-cream-sundae": {
    name: "Ice Cream Sundae",
    image: "/uploads/desserts/icecream_sundae.jpg",
    ingredients: [
      "Scoops of ice cream",
      "Chocolate/caramel syrup",
      "Whipped cream",
      "Nuts and cherries"
    ],
    steps: [
      "Layer scoops of ice cream in a tall glass.",
      "Drizzle syrups, top with whipped cream, nuts and a cherry."
    ],
    history: "Classic American dessert adapted with endless topping variations.",
    famous: "Perfect combo of hot/cold or soft/crunchy toppings."
  }
};

function RecipeDetail() {
  const { recipe } = useParams();
  const key = (recipe || "").toLowerCase();
  const data = recipeDetails[key] || null;

  if (!data) {
    return (
      <div className="recipe-detail-container">
        <h2>Recipe Not Found</h2>
        <Link to="/browse" className="back-link">
          ← Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="recipe-detail-container">
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} className="recipe-detail-img" />

      <h3 className="section-title">🧂 Ingredients</h3>
      <ul>
        {data.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <h3 className="section-title">👩‍🍳 Steps</h3>
      <ol>
        {data.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      <h3 className="section-title">📜 History</h3>
      <p>{data.history}</p>

      <h3 className="section-title">⭐ Famous For</h3>

      <p>{data.famous}</p>

      <Link to="/browse" className="back-link">
        ← Back to Browse
      </Link>
    </div>
  );
}

export default RecipeDetail;
