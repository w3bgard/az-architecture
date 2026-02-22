// About Us page functionality
export class AboutUsPage {
  constructor() {
    this.isLoaded = false;
    this.currentLanguage = document.documentElement.lang || 'en';
  }

  async loadContent() {
    try {
      // Load about us page HTML content
      const response = await fetch('../src/pages/aboutus/aboutus.html');
      if (!response.ok) {
        throw new Error(`Failed to load about us content: ${response.status}`);
      }
      
      const aboutUsHtml = await response.text();
      return aboutUsHtml;
    } catch (error) {
      console.error('Error loading about us content:', error);  
      return this.getFallbackContent();
    }
  }

  getFallbackContent() {
    return `
      <div class="aboutus-page">
        <div class="page-header">
          <h1 class="page-title">About Us</h1>
          <p class="page-subtitle">Understanding our mission and vision</p>
        </div>
        <div class="placeholder-content">
          <p>About us content is being loaded...</p>
        </div>
      </div>
    `;
  }

  async initializePage() {
    console.log('About Us page initialized');
    
    // Wait for i18n to be ready
    if (window.i18n && !window.i18n.initialized) {
      console.log('Waiting for i18n to initialize...');
      await new Promise(resolve => {
        const checkI18n = setInterval(() => {
          if (window.i18n && window.i18n.initialized) {
            clearInterval(checkI18n);
            resolve();
          }
        }, 50);
      });
    }
    
    // Update current language
    this.currentLanguage = document.documentElement.lang || 'en';
    console.log('Current language:', this.currentLanguage);
    
    // Listen for language changes
    document.addEventListener('languageChanged', (e) => {
      this.currentLanguage = e.detail.language;
      this.refreshCurrentView();
    });

    // Add any page-specific interactivity here
    this.setupPageInteractions();
  }

  setupPageInteractions() {
    // Simple fade-in animation for content
    const textContent = document.querySelector('.aboutus-text');
    if (textContent) {
      textContent.style.opacity = '0';
      textContent.style.transition = 'opacity 0.8s ease';
      
      // Trigger fade-in after a brief delay
      setTimeout(() => {
        textContent.style.opacity = '1';
      }, 100);
    }
  }

  refreshCurrentView() {
    // Update current language
    this.currentLanguage = document.documentElement.lang || 'en';
    // Force i18n update if needed
    if (window.i18n && window.i18n.updateDom) {
      window.i18n.updateDom();
    }
  }

  destroy() {
    console.log('About Us page destroyed');
  }
}

export default AboutUsPage;

