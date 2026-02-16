# RecipeShare 🍳

A modern, responsive Node.js web application for sharing and discovering recipes. Built with Express.js, EJS templating, and Bootstrap 5.

## Features

- 📖 **Browse Recipes** - View all shared recipes on the home page
- ➕ **Add Recipes** - Share your favorite recipes with the community
- 👁️ **Recipe Details** - View complete recipe information with ingredients and instructions
- 🗑️ **Manage Recipes** - Delete recipes you've shared
- 📱 **Responsive Design** - Works beautifully on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Beautiful gradient colors and smooth animations

## Technology Stack

- **Backend**: Node.js with Express.js
- **Templating**: EJS
- **Styling**: Bootstrap 5 + Custom CSS
- **Storage**: JSON file-based storage
- **Icons**: Font Awesome 6

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Navigate to the project directory:
```bash
cd recip
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
recip/
├── server.js                 # Main Express server
├── package.json             # Project dependencies
├── public/
│   ├── css/
│   │   └── style.css       # Custom styling
│   └── js/
│       └── main.js         # Client-side JavaScript
├── views/
│   ├── index.ejs           # Home page
│   ├── recipe-detail.ejs   # Recipe detail view
│   ├── add-recipe.ejs      # Add new recipe form
│   ├── layout.ejs          # Layout template
│   └── 404.ejs             # Error page
├── routes/                 # Route handlers
├── data/
│   └── recipes.json        # Recipe database
└── README.md              # This file
```

## Usage

### Viewing Recipes
1. Open `http://localhost:3000`
2. Browse all available recipes
3. Click on any recipe to view detailed information

### Adding a Recipe
1. Click the "Add Recipe" button in the navigation
2. Fill in the recipe details:
   - Title
   - Description
   - Prep and cook times
   - Servings
   - Ingredients (one per line)
   - Instructions
   - Optional emoji representation
3. Click "Share Recipe" to add it to the collection

### Deleting a Recipe
1. Navigate to the recipe detail page
2. Click the "Delete Recipe" button
3. Confirm the deletion

## API Endpoints

- `GET /` - Home page with recipe list
- `GET /recipe/:id` - View specific recipe
- `GET /add-recipe` - Add recipe form
- `POST /add-recipe` - Submit new recipe
- `DELETE /recipe/:id` - Delete a recipe

## Customization

### Changing Colors
Edit the CSS variables in `public/css/style.css`:
```css
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #4ecdc4;
  --dark-color: #2c3e50;
  --light-color: #f8f9fa;
}
```

### Adding New Features
- Modify `server.js` to add new routes
- Create new EJS templates in `views/` folder
- Update `public/js/main.js` for new functionality

## Future Enhancements

- User authentication and accounts
- Recipe ratings and reviews
- Recipe search and filtering
- Image uploads
- Social sharing features
- Recipe categories
- Difficulty levels
- Dietary preferences

## License

MIT License - feel free to use this project for your own purposes

## Support

For issues or questions, feel free to modify and improve the application!

---

Happy cooking! 🍽️ Share your favorite recipes with RecipeShare!
