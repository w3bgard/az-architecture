// Blog page functionality
export class BlogPage {
  constructor() {
    this.isLoaded = false;
    this.blogArticles = [];
    this.currentLanguage = document.documentElement.lang || 'en';
  }

  async loadContent() {
    try {
      // Load blog page HTML content
      const response = await fetch('../src/pages/blog/blog.html');
      if (!response.ok) {
        throw new Error(`Failed to load blog content: ${response.status}`);
      }
      
      const blogHtml = await response.text();
      return blogHtml;
    } catch (error) {
      console.error('Error loading blog content:', error);  
      return this.getFallbackContent();
    }
  }

  getFallbackContent() {
    return `
      <article class="blog-page" id="blog-page">
        <header class="page-header">
          <h1 class="page-title" data-i18n="blog.title">Blog</h1>
          <p class="page-subtitle" data-i18n="blog.subtitle">AZ Architecture Journal — thoughts, stories, and insights shaped with AI.</p>
        </header>
        <div class="placeholder-content">
          <p data-i18n="global.loading">Loading...</p>
        </div>
      </article>
    `;
  }

  async initializePage() {
    console.log('Blog page initialized');
    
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

    // Add page-specific interactivity
    this.setupPageInteractions();
  }

  setupPageInteractions() {
    // Simple fade-in animation for content
    const blogContent = document.querySelector('.blog-content');
    if (blogContent) {
      blogContent.style.opacity = '0';
      blogContent.style.transition = 'opacity 0.8s ease';
      
      // Trigger fade-in after a brief delay
      setTimeout(() => {
        blogContent.style.opacity = '1';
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
    console.log('Blog page destroyed');
  }
}

export default BlogPage;
