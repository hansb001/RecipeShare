// Recipe Share App - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Initialize tooltips if using Bootstrap
  initializeBootstrapTooltips();
  
  // Add any additional initialization here
});

function initializeBootstrapTooltips() {
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
}

// Delete recipe with confirmation
function deleteRecipe(id) {
  if (confirm('Are you sure you want to delete this recipe?')) {
    fetch(`/recipe/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        window.location.reload();
      } else {
        alert('Error deleting recipe');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Error deleting recipe');
    });
  }
}

// Ingredient checklist toggle
function toggleIngredient(ingredientId) {
  const checkbox = document.getElementById(`ingredient_${ingredientId}`);
  if (checkbox) {
    checkbox.checked = !checkbox.checked;
  }
}

// Search functionality (can be enhanced)
function searchRecipes(query) {
  const cards = document.querySelectorAll('.recipe-card');
  const searchQuery = query.toLowerCase();
  
  cards.forEach(card => {
    const title = card.querySelector('.card-title').textContent.toLowerCase();
    const description = card.querySelector('.card-text').textContent.toLowerCase();
    
    if (title.includes(searchQuery) || description.includes(searchQuery)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Print recipe
function printRecipe() {
  window.print();
}

// Share recipe (placeholder for future social share)
function shareRecipe(title) {
  const url = window.location.href;
  const text = `Check out this recipe: ${title}`;
  
  if (navigator.share) {
    navigator.share({
      title: 'RecipeShare',
      text: text,
      url: url
    }).catch(err => console.log('Error sharing:', err));
  } else {
    // Fallback - copy to clipboard
    navigator.clipboard.writeText(`${text} - ${url}`);
    alert('Recipe link copied to clipboard!');
  }
}

// Form validation
function validateRecipeForm() {
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(e) {
      if (!form.checkValidity() === false) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    });
  }
}

// Auto-save form (optional enhancement)
function autoSaveFormData() {
  const form = document.querySelector('form');
  if (form) {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      // Load saved data if exists
      const savedValue = localStorage.getItem(`recipe_${input.name}`);
      if (savedValue) {
        input.value = savedValue;
      }
      
      // Save data on input
      input.addEventListener('change', function() {
        localStorage.setItem(`recipe_${input.name}`, this.value);
      });
    });
    
    // Clear saved data on successful submit
    form.addEventListener('submit', function() {
      inputs.forEach(input => {
        localStorage.removeItem(`recipe_${input.name}`);
      });
    });
  }
}

// Initialize form features
document.addEventListener('DOMContentLoaded', function() {
  validateRecipeForm();
  autoSaveFormData();
});
