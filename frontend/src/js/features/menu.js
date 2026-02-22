// Helper function to wait for window.loadContent to be available
function waitForRouter() {
  return new Promise((resolve) => {
    if (window.loadContent) {
      console.log('Router already loaded');
      resolve();
      return;
    }
    
    let attempts = 0;
    const checkInterval = setInterval(() => {
      attempts++;
      if (window.loadContent) {
        console.log(`Router loaded after ${attempts} attempts`);
        clearInterval(checkInterval);
        resolve();
      } else if (attempts > 50) { // Max 5 seconds
        console.error('Router failed to load within timeout');
        clearInterval(checkInterval);
        resolve(); // Continue anyway
      }
    }, 100);
  });
}

document.addEventListener('DOMContentLoaded', async function() {
  // Wait for router to be ready
  await waitForRouter();
  
  // Load main menu header
  fetch('../src/components/main-menu.html')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(data => {
      const mainMenuContainer = document.createElement('div');
      mainMenuContainer.id = 'main-menu-container';
      mainMenuContainer.innerHTML = data;
      document.body.insertBefore(mainMenuContainer, document.body.firstChild);
      
      console.log('Main menu loaded successfully');
      
      // Load mobile menu
      return loadMobileMenu();
    })
    .then(() => {
      // Load footer after menu components
      return loadFooter();
    })
    .then(() => {
      // Initialize main navigation after all components are loaded
      initializeMainNav();
      initializeMobileNav();
      initializeDropdown();
      initializeMobileMoreMenu();
      
      console.log('All menu components initialized');
    })
    .catch(error => console.error('Error loading menu components:', error));
});

// Function to initialize main navigation
function initializeMainNav() {
  const mainNavLinks = document.querySelectorAll('#main-menu-container .main-nav a:not(.dropdown-trigger)');
  console.log(`Found ${mainNavLinks.length} main navigation links`);
  
  mainNavLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('href').substring(1);
      console.log(`Navigation clicked: ${section}`);
      
      // Update active state
      updateMainNav(section);
      
      // Load content for this section
      if (window.loadContent) {
        console.log(`Loading content for section: ${section}`);
        window.loadContent(section, '');
      } else {
        console.error('window.loadContent is not available');
      }
      
      // Update URL hash
      window.location.hash = `#${section}`;
    });
  });
}

// Function to update main navigation active state
function updateMainNav(section) {
  const mainNavLinks = document.querySelectorAll('#main-menu-container .main-nav a');
  mainNavLinks.forEach(link => {
    if (link.getAttribute('href') === `#${section}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Function to load mobile menu
async function loadMobileMenu() {
  try {
    const response = await fetch('../src/components/mobile-menu.html');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const mobileMenuHTML = await response.text();
    
    if (!mobileMenuHTML.trim()) {
      console.warn('Mobile menu content is empty.');
      return;
    }
    
    // Insert mobile menu at the end of body
    document.body.insertAdjacentHTML('beforeend', mobileMenuHTML);
    
    console.log('Mobile menu loaded successfully');
    
    // Initialize mobile theme, fullscreen, and language toggles after menu is loaded
    setTimeout(() => {
      if (window.initializeMobileThemeToggle) {
        window.initializeMobileThemeToggle();
      }
      if (window.initializeMobileFullscreen) {
        window.initializeMobileFullscreen();
      }
      if (window.initializeMobileLanguageToggle) {
        window.initializeMobileLanguageToggle();
      }
    }, 100);
  } catch (error) {
    console.error('Error loading mobile menu:', error);
  }
}

// Function to initialize mobile navigation
function initializeMobileNav() {
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item:not(.mobile-more-trigger)');
  
  mobileNavItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      
      // Update active state
      updateMobileNavActive(section);
      updateMainNav(section);
      
      // Load content for this section
      if (window.loadContent) {
        window.loadContent(section, '');
      }
      
      // Update URL hash
      window.location.hash = `#${section}`;
    });
  });
}

// Function to update mobile navigation active state
function updateMobileNavActive(activeSection) {
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  mobileNavItems.forEach(item => {
    const section = item.getAttribute('data-section');
    if (section === activeSection) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Function to sync mobile nav with current page state
function syncMobileNavWithRoute(section) {
  updateMobileNavActive(section);
}

// Make mobile nav sync function available globally
window.syncMobileNavWithRoute = syncMobileNavWithRoute;

// Function to initialize dropdown menu
function initializeDropdown() {
  const dropdownTrigger = document.querySelector('.dropdown-trigger');
  const dropdownContainer = document.querySelector('.dropdown-container');
  
  if (!dropdownTrigger || !dropdownContainer) {
    console.warn('Dropdown elements not found');
    return;
  }

  console.log('Initializing dropdown menu');

  // Toggle dropdown on click
  dropdownTrigger.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    dropdownContainer.classList.toggle('active');
    console.log('Dropdown toggled');
  });

  // Handle dropdown item clicks
  const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
  console.log(`Found ${dropdownLinks.length} dropdown links`);
  
  dropdownLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('href').substring(1);
      console.log(`Dropdown item clicked: ${section}`);
      
      // Close dropdown
      dropdownContainer.classList.remove('active');
      
      // Update navigation
      updateMainNav(section);

      // Load content for this section
      if (window.loadContent) {
        console.log(`Loading content from dropdown: ${section}`);
        window.loadContent(section, '');
      } else {
        console.error('window.loadContent is not available in dropdown');
      }
      
      // Update URL hash
      window.location.hash = `#${section}`;
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (!dropdownContainer.contains(e.target)) {
      dropdownContainer.classList.remove('active');
    }
  });
}

// Function to initialize mobile more menu overlay
function initializeMobileMoreMenu() {
  const moreBtn = document.querySelector('.mobile-more-trigger');
  const moreOverlay = document.getElementById('mobile-more-overlay');
  
  if (!moreBtn || !moreOverlay) return;

  // Toggle overlay (open/close)
  moreBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const isActive = moreOverlay.classList.contains('active');
    
    if (isActive) {
      // Close overlay if it's already open
      moreOverlay.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      // Open overlay if it's closed
      moreOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });

  // Close when clicking outside content
  moreOverlay.addEventListener('click', function(e) {
    if (e.target === moreOverlay) {
      moreOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Handle menu item clicks
  const moreLinks = document.querySelectorAll('.mobile-more-list a');
  moreLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      
      // Close overlay
      moreOverlay.classList.remove('active');
      document.body.style.overflow = '';
      
      // Update navigation
      updateMobileNavActive(section);
      updateMainNav(section);
      
      // Load content for this section
      if (window.loadContent) {
        window.loadContent(section, '');
      }
      
      // Update URL hash
      window.location.hash = `#${section}`;
    });
  });
}

// Function to load footer
async function loadFooter() {
  try {
    const response = await fetch('../src/components/footer.html');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const footerHTML = await response.text();
    
    if (!footerHTML.trim()) {
      console.warn('Footer content is empty.');
      return;
    }
    
    // Insert footer at the end of main-container
    const mainContainer = document.getElementById('main-container');
    if (mainContainer) {
      mainContainer.insertAdjacentHTML('beforeend', footerHTML);
    } else {
      // Fallback: append to body
      document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
    
    console.log('Footer loaded successfully');
  } catch (error) {
    console.error('Error loading footer:', error);
  }
}
