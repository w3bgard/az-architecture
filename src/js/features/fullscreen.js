import i18n from '../utils/i18n.js';

document.addEventListener('DOMContentLoaded', () => {
  // Wait for i18n to be ready
  waitForI18n().then(() => {
    initFullscreen();
    initFullscreenNavigation();
    initMobileFullscreen();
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
 * Initialize fullscreen functionality
 */
function initFullscreen() {
  const fullscreenButton = document.getElementById('fullscreen-button');
  const docElement = document.documentElement;
  
  if (!fullscreenButton) {
    console.warn('Fullscreen button not found');
    return;
  }

  // Create fullscreen text element
  const fullscreenText = document.createElement('span');
  fullscreenText.className = 'fullscreen-text';
  fullscreenText.textContent = i18n.getString('controls.fullscreenToggle');
  fullscreenText.setAttribute('data-i18n', 'controls.fullscreenToggle');
  fullscreenButton.parentElement.appendChild(fullscreenText);

  fullscreenButton.addEventListener('click', () => {
    toggleFullScreen(docElement);
  });
}

function toggleFullScreen(docElement) {
  if (!document.fullscreenElement &&    // Standard syntax
      !document.mozFullScreenElement && // Firefox
      !document.webkitFullscreenElement && // Chrome, Safari and Opera
      !document.msFullscreenElement) {  // IE/Edge
    requestFullScreen(docElement);
  } else {
    exitFullScreen();
  }
}

function requestFullScreen(element) {
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.mozRequestFullScreen) { // Firefox
    element.mozRequestFullScreen();
  } else if (element.webkitRequestFullscreen) { // Chrome, Safari and Opera
    element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) { // IE/Edge
    element.msRequestFullscreen();
  }
}

function exitFullScreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.mozCancelFullScreen) { // Firefox
    document.mozCancelFullScreen();
  } else if (document.webkitExitFullscreen) { // Chrome, Safari and Opera
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) { // IE/Edge
    document.msExitFullscreen();
  }
}

// Optional: Listen for fullscreen changes (e.g., user pressing Esc)
document.addEventListener('fullscreenchange', handleFullScreenChange);
document.addEventListener('webkitfullscreenchange', handleFullScreenChange);
document.addEventListener('mozfullscreenchange', handleFullScreenChange);
document.addEventListener('MSFullscreenChange', handleFullScreenChange);

function handleFullScreenChange() {
  const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
  
  if (isFullscreen) {
    console.log("Entered fullscreen mode");
    document.body.classList.add('fullscreen-active');
    console.log("Added fullscreen-active class to body. Classes:", document.body.className);
    updateFullscreenNavButtons();
  } else {
    console.log("Exited fullscreen mode");
    document.body.classList.remove('fullscreen-active');
  }
}

/**
 * Initialize fullscreen navigation buttons (back/forward)
 */
function initFullscreenNavigation() {
  const backBtn = document.getElementById('fullscreen-nav-back');
  const forwardBtn = document.getElementById('fullscreen-nav-forward');
  
  if (!backBtn || !forwardBtn) {
    console.warn('Fullscreen navigation buttons not found');
    return;
  }
  
  // Add click handlers
  backBtn.addEventListener('click', () => {
    if (window.history.length > 1) {
      window.history.back();
    }
  });
  
  forwardBtn.addEventListener('click', () => {
    window.history.forward();
  });
  
  // Update button states on hash change
  window.addEventListener('hashchange', updateFullscreenNavButtons);
  
  // Initial update
  updateFullscreenNavButtons();
}

/**
 * Update the state of fullscreen navigation buttons
 */
function updateFullscreenNavButtons() {
  const backBtn = document.getElementById('fullscreen-nav-back');
  const forwardBtn = document.getElementById('fullscreen-nav-forward');
  
  if (!backBtn || !forwardBtn) return;
  
  // Back button is disabled if there's no history
  // Note: JavaScript cannot directly check forward history, so forward is always enabled
  backBtn.disabled = window.history.length <= 1;
}

/**
 * Initialize mobile fullscreen button
 */
function initMobileFullscreen() {
  // Wait for mobile menu to be loaded
  const checkMobileButton = setInterval(() => {
    const mobileFullscreenButton = document.getElementById('mobile-fullscreen-toggle');
    const docElement = document.documentElement;
    
    if (mobileFullscreenButton) {
      clearInterval(checkMobileButton);
      
      mobileFullscreenButton.addEventListener('click', () => {
        toggleFullScreen(docElement);
        
        // Close the mobile more overlay after clicking
        const moreOverlay = document.getElementById('mobile-more-overlay');
        if (moreOverlay) {
          moreOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
      
      console.log('Mobile fullscreen button initialized');
    }
  }, 100);
  
  // Clear interval after 5 seconds if button not found
  setTimeout(() => {
    clearInterval(checkMobileButton);
  }, 5000);
}

// Make initMobileFullscreen available globally so it can be called after mobile menu loads
window.initializeMobileFullscreen = initMobileFullscreen;
