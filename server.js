const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Data file path
const dataFile = path.join(__dirname, 'data', 'recipes.json');

// Initialize recipes file if it doesn't exist
if (!fs.existsSync(dataFile)) {
  const defaultRecipes = [
    {
      id: 1,
      title: 'Classic Chocolate Chip Cookies',
      description: 'Delicious homemade cookies with chocolate chips',
      ingredients: ['Flour', 'Butter', 'Sugar', 'Eggs', 'Chocolate Chips', 'Vanilla Extract', 'Baking Soda', 'Salt'],
      instructions: 'Mix butter and sugar, add eggs and vanilla. Combine dry ingredients separately, then mix together. Add chocolate chips. Bake at 375°F for 12-15 minutes.',
      prepTime: '15 mins',
      cookTime: '15 mins',
      servings: '24 cookies',
      image: '🍪'
    },
    {
      id: 2,
      title: 'Spaghetti Carbonara',
      description: 'Authentic Italian pasta with creamy sauce',
      ingredients: ['Spaghetti', 'Bacon', 'Eggs', 'Parmesan Cheese', 'Black Pepper', 'Salt'],
      instructions: 'Cook spaghetti. Fry bacon until crispy. Mix eggs with cheese. Toss hot pasta with bacon, then add egg mixture off heat. Season with pepper.',
      prepTime: '10 mins',
      cookTime: '20 mins',
      servings: '4',
      image: '🍝'
    },
    {
      id: 3,
      title: 'Greek Salad',
      description: 'Fresh and healthy Mediterranean salad',
      ingredients: ['Tomatoes', 'Cucumbers', 'Red Onion', 'Kalamata Olives', 'Feta Cheese', 'Olive Oil', 'Oregano', 'Lemon Juice'],
      instructions: 'Chop vegetables into bite-sized pieces. Combine in a bowl. Add olives and feta. Drizzle with olive oil and lemon juice. Season with oregano and salt.',
      prepTime: '15 mins',
      cookTime: '0 mins',
      servings: '4',
      image: '🥗'
    }
  ];
  fs.writeFileSync(dataFile, JSON.stringify(defaultRecipes, null, 2));
}

// Routes
app.get('/', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  res.render('index', { recipes });
});

app.get('/recipe/:id', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  const recipe = recipes.find(r => r.id === parseInt(req.params.id));
  
  if (!recipe) {
    return res.status(404).render('404');
  }
  
  res.render('recipe-detail', { recipe });
});

app.get('/add-recipe', (req, res) => {
  res.render('add-recipe');
});

app.post('/add-recipe', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  
  const newRecipe = {
    id: Math.max(...recipes.map(r => r.id), 0) + 1,
    title: req.body.title,
    description: req.body.description,
    ingredients: req.body.ingredients.split('\n').filter(i => i.trim()),
    instructions: req.body.instructions,
    prepTime: req.body.prepTime,
    cookTime: req.body.cookTime,
    servings: req.body.servings,
    image: req.body.image || '🍴'
  };
  
  recipes.push(newRecipe);
  fs.writeFileSync(dataFile, JSON.stringify(recipes, null, 2));
  
  res.redirect('/');
});

app.delete('/recipe/:id', (req, res) => {
  let recipes = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  recipes = recipes.filter(r => r.id !== parseInt(req.params.id));
  fs.writeFileSync(dataFile, JSON.stringify(recipes, null, 2));
  res.json({ success: true });
});

// Error handling
app.use((req, res) => {
  res.status(404).render('404');
});

app.listen(PORT, () => {
  console.log(`🍳 Recipe sharing app running at http://localhost:${PORT}`);
});
