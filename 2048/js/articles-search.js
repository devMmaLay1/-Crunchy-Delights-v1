// Article search and pagination functionality for Lifestyle Articles
(function () {
  const searchInput = document.querySelector('.articles-search');
  const articlesGrid = document.querySelector('.articles-grid');
  const paginationContainer = document.querySelector('.articles-pagination');
  const categoryButtons = document.querySelectorAll('.category-btn');
  if (!articlesGrid || !paginationContainer) return;

  const CARDS_PER_PAGE = 4;
  let currentPage = 1;
  let currentCategory = 'all';
  let currentSort = 'newest';
  let filteredCards = Array.from(articlesGrid.querySelectorAll('.article-card'));
  const sortSelect = document.querySelector('.sort-select');
  
  // Add popularity data to articles (simulated)
  const popularityData = {
    'healthy-fats': 95,
    'yoga-beginners': 87,
    'sleep-quality': 92,
    'smoothie-bowl': 78,
    'vitamins-health': 83,
    'staying-hydrated': 89
  };
  
  // Add data attributes for sorting
  function initializeArticleData() {
    const articles = articlesGrid.querySelectorAll('.article-card');
    articles.forEach((article, index) => {
      const title = article.querySelector('h3').textContent;
      const dateText = article.querySelector('.article-date').textContent;
      const readTime = article.querySelector('.article-read-time').textContent;
      
      // Generate article ID from title
      const articleId = title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
      article.setAttribute('data-article-id', articleId);
      
      // Set popularity score
      const popularity = popularityData[articleId] || (70 + Math.random() * 25);
      article.setAttribute('data-popularity', Math.round(popularity));
      
      // Parse and set date for sorting
      const dateMatch = dateText.match(/(\w+)\s+(\d+),\s+(\d+)/);
      if (dateMatch) {
        const [, month, day, year] = dateMatch;
        const date = new Date(`${month} ${day}, ${year}`);
        article.setAttribute('data-date', date.getTime());
      }
      
      // Parse read time
      const readTimeMatch = readTime.match(/(\d+)/);
      if (readTimeMatch) {
        article.setAttribute('data-read-time', parseInt(readTimeMatch[1]));
      }
    });
  }

  function sortCards(cards) {
    return cards.sort((a, b) => {
      switch (currentSort) {
        case 'newest':
          return parseInt(b.getAttribute('data-date')) - parseInt(a.getAttribute('data-date'));
        
        case 'oldest':
          return parseInt(a.getAttribute('data-date')) - parseInt(b.getAttribute('data-date'));
        
        case 'popular':
          return parseInt(b.getAttribute('data-popularity')) - parseInt(a.getAttribute('data-popularity'));
        
        case 'alphabetical':
          const titleA = a.querySelector('h3').textContent.toLowerCase();
          const titleB = b.querySelector('h3').textContent.toLowerCase();
          return titleA.localeCompare(titleB);
        
        case 'category':
          const catA = a.getAttribute('data-category');
          const catB = b.getAttribute('data-category');
          if (catA === catB) {
            // If same category, sort by date (newest first)
            return parseInt(b.getAttribute('data-date')) - parseInt(a.getAttribute('data-date'));
          }
          return catA.localeCompare(catB);
        
        case 'read-time':
          return parseInt(a.getAttribute('data-read-time')) - parseInt(b.getAttribute('data-read-time'));
        
        default:
          return 0;
      }
    });
  }

  function filterCards() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let cards = Array.from(articlesGrid.querySelectorAll('.article-card')).filter(card => {
      // Category filter
      const cardCategory = card.getAttribute('data-category');
      const categoryMatch = currentCategory === 'all' || cardCategory === currentCategory;

      // Search filter
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
      const searchMatch = !query || title.includes(query) || desc.includes(query);

      return categoryMatch && searchMatch;
    });
    
    // Apply sorting
    filteredCards = sortCards(cards);
  }

  function renderPagination() {
    const totalPages = Math.max(1, Math.ceil(filteredCards.length / CARDS_PER_PAGE));
    paginationContainer.innerHTML = '';

    // Don't show pagination if only one page or no results
    if (totalPages <= 1) {
      return;
    }

    // Previous button
    const prevBtn = document.createElement('a');
    prevBtn.href = '#';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.classList.add('prev-page');
    prevBtn.setAttribute('aria-label', 'Previous page');
    if (currentPage === 1) {
      prevBtn.classList.add('disabled');
    }
    paginationContainer.appendChild(prevBtn);

    // Page numbers with smart truncation
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // Adjust start if we're near the end
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // First page + ellipsis if needed
    if (startPage > 1) {
      const firstPage = document.createElement('a');
      firstPage.href = '#';
      firstPage.textContent = '1';
      firstPage.setAttribute('aria-label', 'Go to page 1');
      paginationContainer.appendChild(firstPage);

      if (startPage > 2) {
        const ellipsis = document.createElement('span');
        ellipsis.textContent = '...';
        ellipsis.classList.add('pagination-ellipsis');
        paginationContainer.appendChild(ellipsis);
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      const pageBtn = document.createElement('a');
      pageBtn.href = '#';
      pageBtn.textContent = i;
      pageBtn.setAttribute('aria-label', `Go to page ${i}`);
      if (i === currentPage) {
        pageBtn.classList.add('active');
        pageBtn.setAttribute('aria-current', 'page');
      }
      paginationContainer.appendChild(pageBtn);
    }

    // Last page + ellipsis if needed
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        const ellipsis = document.createElement('span');
        ellipsis.textContent = '...';
        ellipsis.classList.add('pagination-ellipsis');
        paginationContainer.appendChild(ellipsis);
      }

      const lastPage = document.createElement('a');
      lastPage.href = '#';
      lastPage.textContent = totalPages;
      lastPage.setAttribute('aria-label', `Go to page ${totalPages}`);
      paginationContainer.appendChild(lastPage);
    }

    // Next button
    const nextBtn = document.createElement('a');
    nextBtn.href = '#';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.classList.add('next-page');
    nextBtn.setAttribute('aria-label', 'Next page');
    if (currentPage === totalPages) {
      nextBtn.classList.add('disabled');
    }
    paginationContainer.appendChild(nextBtn);
  }

  function showPage(page) {
    const totalPages = Math.max(1, Math.ceil(filteredCards.length / CARDS_PER_PAGE));
    currentPage = Math.max(1, Math.min(page, totalPages));

    // Add fade out animation
    Array.from(articlesGrid.querySelectorAll('.article-card')).forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(10px)';
      card.style.display = 'none';
    });

    // Show cards for current page with animation
    setTimeout(() => {
      filteredCards.forEach((card, i) => {
        if (i >= (currentPage - 1) * CARDS_PER_PAGE && i < currentPage * CARDS_PER_PAGE) {
          card.style.display = '';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50 * (i % CARDS_PER_PAGE));
        }
      });
    }, 150);

    renderPagination();
    updatePaginationInfo();

    // Smooth scroll to articles section (more precise targeting)
    if (page > 1) {
      const articlesSection = document.querySelector('.lifestyle-articles');
      if (articlesSection) {
        const headerOffset = 100; // Account for fixed header
        const elementPosition = articlesSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  }

  function updatePaginationInfo() {
    const totalPages = Math.max(1, Math.ceil(filteredCards.length / CARDS_PER_PAGE));
    const startItem = Math.min((currentPage - 1) * CARDS_PER_PAGE + 1, filteredCards.length);
    const endItem = Math.min(currentPage * CARDS_PER_PAGE, filteredCards.length);

    // Create or update pagination info
    let paginationInfo = document.querySelector('.pagination-info');
    if (!paginationInfo) {
      paginationInfo = document.createElement('div');
      paginationInfo.className = 'pagination-info';
      paginationContainer.parentNode.insertBefore(paginationInfo, paginationContainer.nextSibling);
    }

    if (filteredCards.length === 0) {
      paginationInfo.textContent = 'No articles found';
    } else if (filteredCards.length === 1) {
      paginationInfo.textContent = 'Showing 1 article';
    } else if (totalPages === 1) {
      paginationInfo.textContent = `Showing all ${filteredCards.length} articles`;
    } else {
      paginationInfo.textContent = `Showing ${startItem}-${endItem} of ${filteredCards.length} articles`;
    }
  }

  // Pagination click handler (event delegation)
  paginationContainer.addEventListener('click', function (e) {
    const a = e.target.closest('a');
    if (!a || a.classList.contains('disabled')) return;
    e.preventDefault();

    if (a.classList.contains('prev-page')) {
      showPage(currentPage - 1);
    } else if (a.classList.contains('next-page')) {
      showPage(currentPage + 1);
    } else {
      const pageNum = parseInt(a.textContent, 10);
      if (!isNaN(pageNum)) showPage(pageNum);
    }
  });

  // Category filtering
  categoryButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();

      // Update active button
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      // Update current category
      currentCategory = this.getAttribute('data-category');

      // Filter and show results
      filterCards();
      showPage(1);
    });
  });

  // Sorting functionality
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      currentSort = this.value;
      filterCards();
      showPage(1);
    });
  }

  // Search suggestions functionality
  const searchSuggestions = document.querySelector('.search-suggestions');
  const suggestionItems = document.querySelectorAll('.suggestion-item');
  const quickSearchTags = document.querySelectorAll('.search-tag');

  // Show/hide search suggestions
  if (searchInput && searchSuggestions) {
    searchInput.addEventListener('focus', function() {
      if (this.value.trim() === '') {
        searchSuggestions.style.display = 'block';
      }
    });

    searchInput.addEventListener('blur', function() {
      // Delay hiding to allow clicking on suggestions
      setTimeout(() => {
        searchSuggestions.style.display = 'none';
      }, 200);
    });

    searchInput.addEventListener('input', function() {
      if (this.value.trim() === '') {
        searchSuggestions.style.display = 'block';
      } else {
        searchSuggestions.style.display = 'none';
      }
    });
  }

  // Handle suggestion clicks
  suggestionItems.forEach(item => {
    item.addEventListener('click', function() {
      const searchTerm = this.getAttribute('data-search');
      searchInput.value = searchTerm;
      searchSuggestions.style.display = 'none';
      filterCards();
      showPage(1);
    });

    // Add hover effects
    item.addEventListener('mouseenter', function() {
      this.style.backgroundColor = '#f8f9fa';
    });

    item.addEventListener('mouseleave', function() {
      this.style.backgroundColor = 'white';
    });
  });

  // Handle quick search tag clicks
  quickSearchTags.forEach(tag => {
    tag.addEventListener('click', function() {
      const searchTerm = this.getAttribute('data-search');
      searchInput.value = searchTerm;
      filterCards();
      showPage(1);
      
      // Add visual feedback
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });

    // Add hover effects for tags
    tag.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
      this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });

    tag.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = 'none';
    });
  });

  // Enhanced search with better placeholder rotation
  const searchPlaceholders = [
    "Try searching: nutrition, yoga, sleep, vitamins...",
    "Search for: healthy fats, fitness, wellness...",
    "Find articles about: diet, exercise, health...",
    "Look for: recipes, tips, lifestyle advice..."
  ];

  let placeholderIndex = 0;
  if (searchInput) {
    setInterval(() => {
      if (searchInput !== document.activeElement && searchInput.value === '') {
        placeholderIndex = (placeholderIndex + 1) % searchPlaceholders.length;
        searchInput.placeholder = searchPlaceholders[placeholderIndex];
      }
    }, 3000);
  }

  // Search logic (integrated with pagination)
  let debounceTimeout;
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      clearTimeout(debounceTimeout);
      debounceTimeout = setTimeout(() => {
        filterCards();
        showPage(1);
      }, 200);
    });
  }

  // Keyboard navigation for pagination
  document.addEventListener('keydown', function (e) {
    // Only handle keyboard navigation if pagination is visible
    if (paginationContainer.children.length === 0) return;

    const totalPages = Math.max(1, Math.ceil(filteredCards.length / CARDS_PER_PAGE));

    // Left arrow key - Previous page
    if (e.key === 'ArrowLeft' && currentPage > 1) {
      e.preventDefault();
      showPage(currentPage - 1);
    }

    // Right arrow key - Next page
    if (e.key === 'ArrowRight' && currentPage < totalPages) {
      e.preventDefault();
      showPage(currentPage + 1);
    }

    // Home key - First page
    if (e.key === 'Home' && currentPage > 1) {
      e.preventDefault();
      showPage(1);
    }

    // End key - Last page
    if (e.key === 'End' && currentPage < totalPages) {
      e.preventDefault();
      showPage(totalPages);
    }
  });

  // Add loading state for better UX
  function showLoadingState() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'articles-loading';
    loadingDiv.innerHTML = '<div class="loading-spinner"></div><p>Loading articles...</p>';
    articlesGrid.appendChild(loadingDiv);
  }

  function hideLoadingState() {
    const loadingDiv = document.querySelector('.articles-loading');
    if (loadingDiv) {
      loadingDiv.remove();
    }
  }

  // Enhanced showPage with loading state
  const originalShowPage = showPage;
  showPage = function (page) {
    showLoadingState();
    setTimeout(() => {
      hideLoadingState();
      originalShowPage(page);
    }, 100);
  };

  // Add no results message
  function showNoResults() {
    const noResultsDiv = document.createElement('div');
    noResultsDiv.className = 'no-results';
    noResultsDiv.innerHTML = `
      <div class="no-results-icon">
        <i class="fas fa-search"></i>
      </div>
      <h3>No articles found</h3>
      <p>Try adjusting your search terms or category filter.</p>
      <button class="btn btn-outline" onclick="document.querySelector('.articles-search').value=''; document.querySelector('.category-btn[data-category=all]').click();">
        Clear Filters
      </button>
    `;

    // Hide all existing cards
    Array.from(articlesGrid.querySelectorAll('.article-card')).forEach(card => {
      card.style.display = 'none';
    });

    articlesGrid.appendChild(noResultsDiv);
  }

  function hideNoResults() {
    const noResultsDiv = document.querySelector('.no-results');
    if (noResultsDiv) {
      noResultsDiv.remove();
    }
  }

  // Enhanced filterCards with no results handling
  const originalFilterCards = filterCards;
  filterCards = function () {
    hideNoResults();
    originalFilterCards();

    if (filteredCards.length === 0) {
      showNoResults();
    }
  };

  // Initialize article data and render
  initializeArticleData();
  filterCards();
  showPage(1);
})(); 