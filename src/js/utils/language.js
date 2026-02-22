/**
 * Language Switcher Module
 * Handles switching between English and Persian
 */
import i18n from './i18n.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Wait for i18n to be ready
  waitForI18n().then(() => {
    initLanguageControl();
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
 * Initialize language control
 */
function initLanguageControl() {
  const languageToggle = document.getElementById('languageToggle');
  
  if (!languageToggle) {
    console.error('Language toggle button not found');
    return;
  }
  
  // Get the parent element (utility-control div)
  const parentElement = languageToggle.parentElement;
  
  if (!parentElement) {
    console.error('Language toggle parent element not found');
    return;
  }
  
  // Add language text to parent element (not the button)
  const langText = document.createElement('span');
  langText.className = 'lang-text';
  langText.textContent = i18n.getString('controls.languageToggle');
  langText.setAttribute('data-i18n', 'controls.languageToggle');
  parentElement.appendChild(langText);
  
  // Handle language toggle click
  languageToggle.addEventListener('click', toggleLanguage);
  
  // Initialize mobile language toggle
  initializeMobileLanguageToggle();
  
  // Initialize language based on saved preference
  setInitialLanguage();
}

/**
 * Initialize mobile language toggle (can be called independently)
 */
function initializeMobileLanguageToggle() {
  const mobileLanguageToggle = document.getElementById('mobile-language-toggle');
  if (mobileLanguageToggle && !mobileLanguageToggle.dataset.initialized) {
    mobileLanguageToggle.dataset.initialized = 'true';
    mobileLanguageToggle.addEventListener('click', toggleLanguage);
    console.log('Mobile language toggle initialized');
  }
}

// Export the mobile language toggle initializer for use in menu.js
window.initializeMobileLanguageToggle = initializeMobileLanguageToggle;

/**
 * Toggle between English and Persian
 */
function toggleLanguage() {
  const currentLang = i18n.getCurrentLanguage();
  const newLang = currentLang === 'en' ? 'fa' : 'en';
  
  i18n.changeLanguage(newLang);
}

/**
 * Set initial language based on saved preference or browser settings
 */
function setInitialLanguage() {
  // Current language is already set in i18n.init()
  const currentLang = i18n.getCurrentLanguage();
  
  // For debugging
  console.log(`Initial language: ${currentLang}`);
  
  // Update DOM with correct translations
  i18n.updateDom();
}

/**
 * Update page title when language changes
 * This listener ensures that the page title is updated when the user switches languages
 */
document.addEventListener('languageChanged', () => {
  // Get the current page from the URL hash
  const hash = window.location.hash;
  if (hash) {
    const parts = hash.substring(1).split('/');
    const section = parts[0] || 'home';
    
    // Update the page title with the new language
    if (i18n && i18n.setPageTitle) {
      i18n.setPageTitle(section);
    }
  }
});
