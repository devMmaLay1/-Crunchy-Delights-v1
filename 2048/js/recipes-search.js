// Recipe search, filtering, and pagination functionality
(function() {
  const recipeSearch = document.querySelector('.recipe-search');
  const recipesGrid = document.querySelector('.recipes-grid');
  const recipePagination = document.querySelector('.all-recipes .pagination');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const categoryTags = document.querySelectorAll('.recipe-category-tag');
  const categoryCards = document.querySelectorAll('.category-card');
  const searchSuggestions = document.querySelector('.recipe-search-suggestions');
  const suggestionItems = document.querySelectorAll('.recipe-suggestion-item');
  
  if (!recipesGrid || !recipePagination) return;

  const RECIPES_PER_PAGE = 6;
  let currentPage = 1;
  let currentFilter = 'all';
  let currentCategory = 'all';
  let filteredRecipes = Array.from(recipesGrid.querySelectorAll('.recipe-card'));

  // Recipe data with ratings and popularity
  const recipeData = {
    'smoothie-bowl': { rating: 4.8, popularity: 95, date: '2025-01-15', time: 5 },
    'veggie-power-bowl': { rating: 4.6, popularity: 87, date: '2025-01-10', time: 15 },
    'energy-balls': { rating: 4.9, popularity: 92, date: '2025-01-05', time: 10 },
    'chocolate-mousse': { rating: 4.7, popularity: 89, date: '2025-01-20', time: 20 },
    'overnight-oats': { rating: 4.5, popularity: 85, date: '2025-01-25', time: 5 },
    'jollof-rice-chicken': { rating: 4.8, popularity: 93, date: '2025-01-30', time: 45 },
    'spaghetti-bolognese': { rating: 4.9, popularity: 97, date: '2025-02-05', time: 60 },
    'fried-rice-plantain': { rating: 4.7, popularity: 91, date: '2025-02-10', time: 35 },
    'homemade-pizza': { rating: 4.8, popularity: 94, date: '2025-02-12', time: 25 },
    'gourmet-hotdog': { rating: 4.5, popularity: 88, date: '2025-02-14', time: 15 },
    'chicken-shawarma': { rating: 4.7, popularity: 92, date: '2025-02-16', time: 40 },
    'classic-hamburger': { rating: 4.6, popularity: 90, date: '2025-02-18', time: 20 },
    'boiled-eggs-bread-tea': { rating: 4.4, popularity: 86, date: '2025-02-20', time: 15 },
    'oats-milk-banana-honey': { rating: 4.6, popularity: 89, date: '2025-02-22', time: 10 },
    'pancakes-syrup-fruit': { rating: 4.8, popularity: 96, date: '2025-02-24', time: 25 },
    'yogurt-granola': { rating: 4.5, popularity: 87, date: '2025-02-26', time: 5 },
    'chicken-pie': { rating: 4.7, popularity: 93, date: '2025-02-28', time: 60 },
    'meat-pie': { rating: 4.6, popularity: 89, date: '2025-03-02', time: 50 },
    'rainbow-buddha-bowl': { rating: 4.8, popularity: 95, date: '2025-03-04', time: 30 },
    'mixed-nuts-dried-fruits': { rating: 4.5, popularity: 84, date: '2025-03-06', time: 5 },
    'homemade-popcorn': { rating: 4.4, popularity: 82, date: '2025-03-08', time: 10 },
    'homemade-ice-cream': { rating: 4.9, popularity: 98, date: '2025-03-10', time: 240 }
  };

  // Initialize recipe data
  function initializeRecipeData() {
    const recipes = recipesGrid.querySelectorAll('.recipe-card');
    recipes.forEach(recipe => {
      const recipeId = recipe.querySelector('.save-recipe').getAttribute('data-recipe-id');
      const data = recipeData[recipeId] || { rating: 4.5, popularity: 80, date: '2025-01-01', time: 20 };
      
      recipe.setAttribute('data-rating', data.rating);
      recipe.setAttribute('data-popularity', data.popularity);
      recipe.setAttribute('data-date', data.date);
      recipe.setAttribute('data-time', data.time);
      
      // No rating display - removed as requested
    });
  }

  // generateStars function removed - no longer needed

  // Sorting functions
  function sortRecipes(recipes) {
    return recipes.sort((a, b) => {
      switch (currentFilter) {
        case 'popular':
          return parseInt(b.getAttribute('data-popularity')) - parseInt(a.getAttribute('data-popularity'));
        case 'newest':
          return new Date(b.getAttribute('data-date')) - new Date(a.getAttribute('data-date'));
        default:
          return 0;
      }
    });
  }

  // Filter recipes
  function filterRecipes() {
    const query = (recipeSearch?.value || '').trim().toLowerCase();
    let recipes = Array.from(recipesGrid.querySelectorAll('.recipe-card')).filter(recipe => {
      // Category filter
      const recipeCategory = recipe.getAttribute('data-category');
      const categoryMatch = currentCategory === 'all' || recipeCategory === currentCategory;
      
      // Quick category filter
      if (currentCategory === 'quick') {
        const time = parseInt(recipe.getAttribute('data-time'));
        return time < 15 && (!query || matchesSearch(recipe, query));
      }
      
      // Search filter
      const searchMatch = !query || matchesSearch(recipe, query);
      
      return categoryMatch && searchMatch;
    });
    
    // Apply sorting
    filteredRecipes = sortRecipes(recipes);
  }

  function matchesSearch(recipe, query) {
    const title = recipe.querySelector('h3')?.textContent.toLowerCase() || '';
    const description = recipe.querySelector('p')?.textContent.toLowerCase() || '';
    const category = recipe.querySelector('.recipe-category')?.textContent.toLowerCase() || '';
    const ingredients = recipe.querySelector('.view-recipe-link')?.getAttribute('data-ingredients')?.toLowerCase() || '';
    
    return title.includes(query) || description.includes(query) || 
           category.includes(query) || ingredients.includes(query);
  }

  // Pagination
  function renderPagination() {
    const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE));
    recipePagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    // Previous button
    const prevBtn = document.createElement('a');
    prevBtn.href = '#';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.classList.add('prev-page');
    if (currentPage === 1) prevBtn.classList.add('disabled');
    recipePagination.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      const pageBtn = document.createElement('a');
      pageBtn.href = '#';
      pageBtn.textContent = i;
      if (i === currentPage) pageBtn.classList.add('active');
      recipePagination.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = document.createElement('a');
    nextBtn.href = '#';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.classList.add('next-page');
    if (currentPage === totalPages) nextBtn.classList.add('disabled');
    recipePagination.appendChild(nextBtn);
  }

  // Loading state functions for recipes
  function showRecipeLoadingState() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'recipes-loading';
    loadingDiv.innerHTML = `
      <div class="loading-spinner"></div>
      <p>Loading delicious recipes...</p>
    `;
    recipesGrid.appendChild(loadingDiv);
  }

  function hideRecipeLoadingState() {
    const loadingDiv = document.querySelector('.recipes-loading');
    if (loadingDiv) {
      loadingDiv.remove();
    }
  }

  function showPage(page) {
    const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE));
    currentPage = Math.max(1, Math.min(page, totalPages));
    
    // Show loading state
    showRecipeLoadingState();
    
    // Hide all recipes
    Array.from(recipesGrid.querySelectorAll('.recipe-card')).forEach(recipe => {
      recipe.style.display = 'none';
      recipe.style.opacity = '0';
    });
    
    // Show recipes for current page with animation after loading
    setTimeout(() => {
      hideRecipeLoadingState();
      filteredRecipes.forEach((recipe, i) => {
        if (i >= (currentPage - 1) * RECIPES_PER_PAGE && i < currentPage * RECIPES_PER_PAGE) {
          recipe.style.display = '';
          setTimeout(() => {
            recipe.style.opacity = '1';
          }, 50 * (i % RECIPES_PER_PAGE));
        }
      });
    }, 300);
    
    renderPagination();
    updateRecipeInfo();
  }

  function updateRecipeInfo() {
    const startItem = Math.min((currentPage - 1) * RECIPES_PER_PAGE + 1, filteredRecipes.length);
    const endItem = Math.min(currentPage * RECIPES_PER_PAGE, filteredRecipes.length);
    
    let infoElement = document.querySelector('.recipe-info');
    if (!infoElement) {
      infoElement = document.createElement('div');
      infoElement.className = 'recipe-info';
      infoElement.style.cssText = 'text-align:center;margin-top:1rem;color:var(--text-muted);font-size:0.9rem;';
      recipePagination.parentNode.insertBefore(infoElement, recipePagination.nextSibling);
    }
    
    if (filteredRecipes.length === 0) {
      infoElement.textContent = 'No recipes found';
    } else if (filteredRecipes.length === 1) {
      infoElement.textContent = 'Showing 1 recipe';
    } else {
      infoElement.textContent = `Showing ${startItem}-${endItem} of ${filteredRecipes.length} recipes`;
    }
  }

  // Event listeners
  
  // Search functionality
  let searchTimeout;
  if (recipeSearch) {
    recipeSearch.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        try {
          filterRecipes();
          showPage(1);
          
          // Show no results message if needed
          if (filteredRecipes.length === 0 && this.value.trim() !== '') {
            showNoResultsMessage(this.value.trim());
          }
        } catch (error) {
          console.error('Search error:', error);
          handleSearchError();
        }
      }, 300);
    });

    // Search suggestions
    recipeSearch.addEventListener('focus', function() {
      if (this.value.trim() === '' && searchSuggestions) {
        searchSuggestions.style.display = 'block';
      }
    });

    recipeSearch.addEventListener('blur', function() {
      setTimeout(() => {
        if (searchSuggestions) searchSuggestions.style.display = 'none';
      }, 200);
    });
  }

  // Suggestion clicks
  suggestionItems.forEach(item => {
    item.addEventListener('click', function() {
      const searchTerm = this.getAttribute('data-search');
      recipeSearch.value = searchTerm;
      searchSuggestions.style.display = 'none';
      filterRecipes();
      showPage(1);
    });

    item.addEventListener('mouseenter', function() {
      this.style.backgroundColor = '#f8f9fa';
    });

    item.addEventListener('mouseleave', function() {
      this.style.backgroundColor = 'white';
    });
  });

  // Filter buttons
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.getAttribute('data-filter');
      filterRecipes();
      showPage(1);
    });
  });

  // Category tags
  categoryTags.forEach(tag => {
    tag.addEventListener('click', function() {
      // Remove active state from all tags
      categoryTags.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      currentCategory = this.getAttribute('data-category');
      filterRecipes();
      showPage(1);
      
      // Visual feedback
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });

    // Hover effects
    tag.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
      this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });

    tag.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = 'none';
    });
  });

  // Category cards (Browse by Category section)
  categoryCards.forEach(card => {
    card.addEventListener('click', function() {
      // Remove active state from category tags
      categoryTags.forEach(t => t.classList.remove('active'));
      
      // Set the category from the card
      currentCategory = this.getAttribute('data-category');
      
      // Filter recipes
      filterRecipes();
      showPage(1);
      
      // Scroll to recipes section smoothly
      const recipesSection = document.querySelector('.all-recipes');
      if (recipesSection) {
        const headerOffset = 100; // Account for fixed header
        const elementPosition = recipesSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      
      // Visual feedback
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 200);
    });

    // Hover effects for category cards
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
      this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    });
  });

  // Pagination clicks
  recipePagination.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (!link || link.classList.contains('disabled')) return;
    e.preventDefault();
    
    if (link.classList.contains('prev-page')) {
      showPage(currentPage - 1);
    } else if (link.classList.contains('next-page')) {
      showPage(currentPage + 1);
    } else {
      const pageNum = parseInt(link.textContent);
      if (!isNaN(pageNum)) showPage(pageNum);
    }
  });

  // Success message system
  function showSuccessMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessage = document.querySelector('.recipe-success-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `recipe-success-message ${type}`;
    messageDiv.innerHTML = `
      <div class="message-content">
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Show with animation
    setTimeout(() => {
      messageDiv.classList.add('show');
    }, 10);
    
    // Hide after 3 seconds
    setTimeout(() => {
      messageDiv.classList.remove('show');
      setTimeout(() => {
        messageDiv.remove();
      }, 300);
    }, 3000);
  }

  // Error handling for search
  function handleSearchError() {
    showSuccessMessage('Search temporarily unavailable. Please try again.', 'error');
  }

  // No results message
  function showNoResultsMessage(searchTerm) {
    showSuccessMessage(`No recipes found for "${searchTerm}". Try different keywords or browse categories.`, 'error');
  }

  // Add success messages for recipe actions
  document.addEventListener('click', function(e) {
    // Save recipe success
    if (e.target.closest('.save-recipe')) {
      const button = e.target.closest('.save-recipe');
      const recipeTitle = button.closest('.recipe-card').querySelector('h3').textContent;
      
      if (button.classList.contains('saved')) {
        showSuccessMessage(`"${recipeTitle}" removed from saved recipes`);
      } else {
        showSuccessMessage(`"${recipeTitle}" saved successfully!`);
      }
    }
    
    // Print recipe success
    if (e.target.closest('.print-recipe')) {
      const button = e.target.closest('.print-recipe');
      const recipeTitle = button.closest('.recipe-card').querySelector('h3').textContent;
      showSuccessMessage(`"${recipeTitle}" sent to printer`);
    }
  });

  // Initialize
  initializeRecipeData();
  filterRecipes();
  showPage(1);

  // Add "All" button to category tags for reset
  const allButton = document.createElement('button');
  allButton.className = 'recipe-category-tag active';
  allButton.setAttribute('data-category', 'all');
  allButton.style.cssText = 'background:#f0f0f0;color:var(--text);border:none;padding:0.3rem 0.8rem;border-radius:20px;font-size:0.85rem;cursor:pointer;margin-right:0.5rem;';
  allButton.innerHTML = '🍽️ All Recipes';
  
  const quickFilters = document.querySelector('.recipe-quick-filters');
  const firstTag = quickFilters.querySelector('.recipe-category-tag');
  quickFilters.insertBefore(allButton, firstTag);
  
  // Add event listener to the new "All" button
  allButton.addEventListener('click', function() {
    categoryTags.forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    currentCategory = 'all';
    filterRecipes();
    showPage(1);
  });

})();