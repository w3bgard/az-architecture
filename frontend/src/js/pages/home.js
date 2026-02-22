// Home page functionality

export class HomePage {
  constructor() {
    this.isLoaded = false;
  }

  async loadContent() {
    return `
      <!-- Home Page Component -->
      <div class="home-hero">
        <div class="hero-content">
          <div class="hero-text">
            <div class="hero-logo-container">
              <img src="assets/images/logo/AZ-Arch.svg" alt="AZ Arch Logo" class="hero-logo">
            </div>
            <p class="hero-tagline" data-i18n="home.tagline">
              The Architecture Network
            </p>
            <p class="hero-subtitle" data-i18n="home.subtitle">
              Turning insights into design opportunities
            </p>
          </div>
        </div>
      </div>

      <!-- Home Content Sections - Below the fold -->
      <div class="home-sections">
        <!-- Quick Access Cards -->
        <div class="quick-access-grid">
          <a href="#explore" class="access-card" data-category="explore">
            <div class="card-icon">
              <i class="fas fa-compass"></i>
            </div>
            <h3 class="card-title" data-i18n="navigation.explore">Explore</h3>
            <p class="card-description" data-i18n="home.explore.description">Projects & Heritage</p>
          </a>

          <a href="#network" class="access-card" data-category="network">
            <div class="card-icon">
              <i class="fas fa-users"></i>
            </div>
            <h3 class="card-title" data-i18n="navigation.network">Network</h3>
            <p class="card-description" data-i18n="home.network.description">Connect & Collaborate</p>
          </a>

          <a href="#blog" class="access-card" data-category="blog">
            <div class="card-icon">
              <i class="fas fa-book-open"></i>
            </div>
            <h3 class="card-title" data-i18n="navigation.blog">Blog</h3>
            <p class="card-description" data-i18n="home.blog.description">Insights & Stories</p>
          </a>
        </div>

        <!-- Stats Section -->
        <div class="stats-section">
          <div class="stat-item">
            <div class="stat-number" data-count="150">0</div>
            <div class="stat-label" data-i18n="home.stats.projects">Projects</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-count="500">0</div>
            <div class="stat-label" data-i18n="home.stats.professionals">Professionals</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-count="50">0</div>
            <div class="stat-label" data-i18n="home.stats.heritage">Heritage Sites</div>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="cta-section">
          <p class="cta-text" data-i18n="home.cta.text">Join the architecture community</p>
          <a href="#network" class="cta-button" data-i18n="home.cta.button">Get Started</a>
        </div>
      </div>
    `;
  }

  initializePage() {
    console.log('Home page initialized');
    this.animateStats();
    this.initializeCardHoverEffects();
  }

  animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          const target = parseInt(entry.target.getAttribute('data-count'));
          this.countUp(entry.target, target);
          entry.target.classList.add('animated');
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
  }

  countUp(element, target) {
    let current = 0;
    const increment = target / 60;
    const duration = 2000;
    const stepTime = duration / 60;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target + '+';
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, stepTime);
  }

  initializeCardHoverEffects() {
    const cards = document.querySelectorAll('.access-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', (e) => {
        card.style.transform = 'translateY(-8px)';
      });
      card.addEventListener('mouseleave', (e) => {
        card.style.transform = 'translateY(0)';
      });
    });
  }

  // Cleanup method
  destroy() {
    console.log('Home page destroyed');
  }
}

// Initialize home page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash === '' || window.location.hash === '#home') {
    const homePage = new HomePage();
    // Wait a bit for the router to load the content
    setTimeout(() => {
      homePage.initializePage();
    }, 100);
  }
});

// Export for use in router
export default HomePage;
