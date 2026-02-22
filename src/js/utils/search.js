/**
 * Search Control Module
 * Handles search button click and dynamic input field display
 */
import i18n from './i18n.js';

document.addEventListener('DOMContentLoaded', () => {
  // Wait for i18n to be ready
  waitForI18n().then(() => {
    initSearchControl();
  });
});

/**
 * Wait for i18n to be initialized
 */
function waitForI18n() {
  return new Promise((resolve) => {
    if (window.i18n && window.i18n.initialized) {
      resolve();
      return;
    }
    
    const checkInterval = setInterval(() => {
      if (window.i18n && window.i18n.initialized) {
        clearInterval(checkInterval);
        resolve();
      }
    }, 50);
    
    // Timeout after 3 seconds
    setTimeout(() => {
      clearInterval(checkInterval);
      resolve();
    }, 3000);
  });
}

/**
 * Initialize search control
 */
function initSearchControl() {
  const searchToggle = document.getElementById('searchToggle');
  
  if (!searchToggle) {
    console.error('Search toggle button not found');
    return;
  }
  
  // Get the parent element (utility-control div)
  const parentElement = searchToggle.parentElement;
  
  if (!parentElement) {
    console.error('Search toggle parent element not found');
    return;
  }
  
  // Add search text to parent element (not the button)
  const searchText = document.createElement('span');
  searchText.className = 'search-text';
  searchText.textContent = i18n.getString('controls.searchToggle');
  searchText.setAttribute('data-i18n', 'controls.searchToggle');
  parentElement.appendChild(searchText);
  
  // Create search input field (initially hidden)
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.className = 'search-input';
  searchInput.setAttribute('aria-label', i18n.getString('controls.searchToggle'));
  searchInput.setAttribute('placeholder', i18n.getString('controls.searchPlaceholder'));
  searchInput.setAttribute('data-i18n-attr', 'placeholder');
  searchInput.setAttribute('data-i18n', 'controls.searchPlaceholder');
  searchInput.style.display = 'none';
  parentElement.appendChild(searchInput);
  
  // Handle search toggle click
  searchToggle.addEventListener('click', () => {
    toggleSearchInput(searchInput);
  });
  
  // Handle click outside to close search input
  document.addEventListener('click', (event) => {
    if (!parentElement.contains(event.target) && searchInput.style.display === 'flex') {
      searchInput.style.display = 'none';
    }
  });
  
  // Handle Enter key in search input
  searchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      performSearch(searchInput.value);
    }
  });
}

/**
 * Toggle search input visibility
 */
function toggleSearchInput(searchInput) {
  if (searchInput.style.display === 'none' || searchInput.style.display === '') {
    searchInput.style.display = 'flex';
    searchInput.focus();
  } else {
    searchInput.style.display = 'none';
  }
}

/**
 * Perform search operation
 * @param {string} query - Search query
 */
function performSearch(query) {
  if (!query.trim()) {
    return;
  }
  
  console.log('Searching for:', query);
  
  // Check if we're on a static page
  if (window.STATIC_PAGE_TYPE) {
    // Redirect to main app explore page with search query
    const basePath = window.STATIC_PAGE_BASE || '../../../public/';
    window.location.href = `${basePath}index.html#explore`;
    return;
  }
  
  // Check if we're on the explore page and search heritage items
  const explorePage = window.currentPageInstance;
  
  if (explorePage && typeof explorePage.searchHeritage === 'function') {
    // Search heritage items
    const results = explorePage.searchHeritage(query);
    
    // If we found results and we're not already on the heritage subsection, switch to it
    if (results.length > 0) {
      // Switch to heritage subsection if not already there
      if (explorePage.currentSubsection !== 'heritage') {
        // Find and click the heritage button
        const heritageBtn = document.querySelector('[data-subsection="heritage"]');
        if (heritageBtn) {
          heritageBtn.click();
        }
      }
      
      // Navigate to explore page if not already there
      const currentPath = window.location.hash;
      if (!currentPath.includes('explore')) {
        window.location.hash = '#explore';
      }
      
      console.log(`Found ${results.length} heritage items matching "${query}"`);
    } else {
      console.log('No heritage items found for query:', query);
    }
  } else {
    // If not on explore page, navigate to it and perform search
    window.location.hash = '#explore';
    
    // Wait for page to load and then search
    setTimeout(() => {
      const explorePage = window.currentPageInstance;
      if (explorePage && typeof explorePage.searchHeritage === 'function') {
        explorePage.searchHeritage(query);
        
        // Switch to heritage subsection
        const heritageBtn = document.querySelector('[data-subsection="heritage"]');
        if (heritageBtn) {
          heritageBtn.click();
        }
      }
    }, 500);
  }
}
