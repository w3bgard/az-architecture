// Import home page module
import { HomePage } from '../pages/home.js';
// Import page modules
import { ExplorePage } from '../pages/explore.js';
import { NetworkPage } from '../pages/network.js';
import { BlogPage } from '../pages/blog.js';
import { AboutUsPage } from '../pages/aboutus.js';
import { ProjectDetailPage } from '../pages/project-detail.js';
// Import i18n for page titles
import i18n from '../utils/i18n.js';

// Simple router for handling content loading
document.addEventListener('DOMContentLoaded', function() {
  console.log('Router DOMContentLoaded event fired');
  
  // Disable browser's automatic scroll restoration
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  
  const contentContainer = document.getElementById('app-content');
  const mainContent = contentContainer?.querySelector('.main-content');
  
  if (!contentContainer) {
    console.error('app-content container not found');
  }
  if (!mainContent) {
    console.error('main-content container not found');
  }
  
  // Helper function to scroll all containers to top
  function scrollToTop() {
    // Scroll window to top
    window.scrollTo(0, 0);
    
    // Scroll document element
    document.documentElement.scrollTop = 0;
    
    // Scroll body
    document.body.scrollTop = 0;
    
    // Scroll content containers if they have overflow
    if (contentContainer) {
      contentContainer.scrollTop = 0;
    }
    if (mainContent) {
      mainContent.scrollTop = 0;
    }
    
    // Scroll any other scrollable containers
    const scrollableContainers = document.querySelectorAll('.main-content, .content-container, #app-content');
    scrollableContainers.forEach(container => {
      container.scrollTop = 0;
    });
  }
  
  // Make scrollToTop available globally
  window.scrollToTop = scrollToTop;
  
  // Function to clean up the current page instance before loading new content
  function cleanupCurrentPage() {
    if (window.currentPageInstance && typeof window.currentPageInstance.destroy === 'function') {
      window.currentPageInstance.destroy();
    }
    window.currentPageInstance = null;
  }
  
  // Function to load content for a specific section and subsection
  window.loadContent = async function(section, subsection) {
    console.log(`loadContent called with section: ${section}, subsection: ${subsection}`);
    
    if (!contentContainer || !mainContent) {
      console.error('Content containers not found');
      return;
    }
    
    // Cleanup previous page before loading new content
    cleanupCurrentPage();
    
    // Reset scroll position to top immediately on page change
    scrollToTop();
    
    try {
      // Handle home page
      if (section === 'home') {
        i18n.setPageTitle('home');
        const homePage = new HomePage();
        const homeContent = await homePage.loadContent();
        mainContent.innerHTML = homeContent;
        
        // Store home page instance for cleanup
        window.currentPageInstance = homePage;
        
        // Initialize home page after content is loaded
        setTimeout(() => {
          homePage.initializePage();
        }, 100);
        
        // Update i18n if available
        if (window.i18n && window.i18n.updateDom) {
          window.i18n.updateDom();
        }
      } else if (section === 'explore') {
        // Handle explore section
        i18n.setPageTitle('explore');
        const explorePage = new ExplorePage();
        const exploreContent = await explorePage.loadContent();
        mainContent.innerHTML = exploreContent;
        
        // Store instance for global access (e.g., for search functionality)
        window.currentPageInstance = explorePage;
        
        // Initialize explore page after content is loaded
        setTimeout(async () => {
          await explorePage.initializePage();
          
          // Update i18n if available
          if (window.i18n && window.i18n.updateDom) {
            window.i18n.updateDom();
          }
        }, 100);
      } else if (section === 'network') {
        // Handle network section
        i18n.setPageTitle('network');
        const networkPage = new NetworkPage();
        const networkContent = await networkPage.loadContent();
        mainContent.innerHTML = networkContent;
        
        // Store instance for potential cleanup
        window.currentPageInstance = networkPage;
        
        // Initialize network page after content is loaded
        setTimeout(() => {
          networkPage.initializePage();
        }, 100);
        
        // Update i18n if available
        if (window.i18n && window.i18n.updateDom) {
          window.i18n.updateDom();
        }
      } else if (section === 'blog') {
        // Handle blog section via SPA
        i18n.setPageTitle('blog');
        const blogPage = new BlogPage();
        const blogContent = await blogPage.loadContent();
        mainContent.innerHTML = blogContent;
        
        // Store instance for potential cleanup
        window.currentPageInstance = blogPage;
        
        // Initialize blog page after content is loaded
        setTimeout(() => {
          blogPage.initializePage();
          
          // Update i18n if available
          if (window.i18n && window.i18n.updateDom) {
            window.i18n.updateDom();
          }
        }, 100);
      } else if (section === 'aboutus') {
        // Handle about us section via SPA
        i18n.setPageTitle('aboutus');
        const aboutUsPage = new AboutUsPage();
        const aboutUsContent = await aboutUsPage.loadContent();
        mainContent.innerHTML = aboutUsContent;
        
        // Store instance for potential cleanup
        window.currentPageInstance = aboutUsPage;
        
        // Initialize about us page after content is loaded
        setTimeout(() => {
          aboutUsPage.initializePage();
          
          // Update i18n if available
          if (window.i18n && window.i18n.updateDom) {
            window.i18n.updateDom();
          }
        }, 100);
      } else if (section === 'heritage' || section === 'contemporary') {
        // Handle project detail page (both heritage and contemporary)
        const projectDetailPage = new ProjectDetailPage();
        const projectContent = await projectDetailPage.loadContent();
        mainContent.innerHTML = projectContent;
        
        // Store instance for global access
        window.currentPageInstance = projectDetailPage;
        
        // Initialize project detail page after content is loaded
        setTimeout(async () => {
          await projectDetailPage.initializePage();
          
          // Update i18n if available
          if (window.i18n && window.i18n.updateDom) {
            window.i18n.updateDom();
          }
        }, 100);
      } else {
        // Try to set page title from i18n, fallback to section name
        try {
          i18n.setPageTitle(section);
        } catch {
          // Fallback for unknown sections
          const appName = i18n.getString('global.appName');
          document.title = `${appName} | ${section.charAt(0).toUpperCase() + section.slice(1)}`;
        }
        
        // For demonstration, we'll just show a placeholder
        mainContent.innerHTML = `
          <div class="content-container">
            <h1>${section.charAt(0).toUpperCase() + section.slice(1)}</h1>
            <h2>${subsection.charAt(0).toUpperCase() + subsection.slice(1)}</h2>
            <p>Content for ${section} > ${subsection} would be loaded here.</p>
          </div>
        `;
      }
      
      // Scroll to top again after content is fully loaded
      scrollToTop();
      
      // Use requestAnimationFrame to ensure scroll happens after render
      requestAnimationFrame(() => {
        scrollToTop();
      });
      
      // Dispatch event to notify content has changed
      const contentChangedEvent = new CustomEvent('contentChanged', {
        detail: { section, subsection }
      });
      document.dispatchEvent(contentChangedEvent);
    } catch (error) {
      console.error('Error loading content:', error);
      mainContent.innerHTML = `<div class="error-message">Error loading content. Please try again.</div>`;
    }
  };
  
  console.log('window.loadContent is now available');
  
  // Check for URL hash on page load
  const checkInitialRoute = () => {
    try {
      const hash = window.location.hash;
      if (hash) {
        const parts = hash.substring(1).split('/');
        const section = parts[0] || 'home';
        
        // Load content
        loadContent(section, '');
        
        // Set active main menu item
        updateMainNav(section);
      } else {
        // Handle default route when no hash is present - load home page
        const defaultSection = 'home';
        
        // Load home page
        loadContent(defaultSection, '');
        
        // Update URL hash to reflect default route
        window.location.hash = `#${defaultSection}`;
      }
    } catch (error) {
      console.error('Error in route handling:', error);
    }
  };
  
  // Helper function to update main navigation state
  function updateMainNav(section) {
    const mainNavLinks = document.querySelectorAll('#main-menu-container .main-nav a');
    mainNavLinks.forEach(link => {
      if (link.getAttribute('href') === `#${section}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    
    // Also sync mobile navigation if available
    if (window.syncMobileNavWithRoute) {
      window.syncMobileNavWithRoute(section);
    }
  }
  
  // Listen for hash changes
  window.addEventListener('hashchange', function() {
    // Scroll to top immediately when hash changes
    scrollToTop();
    checkInitialRoute();
  });
  
  // Check initial route on page load - use requestAnimationFrame for better performance
  window.requestAnimationFrame(() => {
    // Small delay to ensure menus are loaded
    setTimeout(checkInitialRoute, 300);
  });
});
