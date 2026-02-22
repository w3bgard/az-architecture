// Network page functionality
export class NetworkPage {
  constructor() {
    this.isLoaded = false;
    this.currentSubsection = 'architects';
    this.networkData = [];
    this.filteredData = [];
    this.currentLanguage = document.documentElement.lang || 'en';
    this.filterConfigs = this.getFilterConfigs();
  }

  getFilterConfigs() {
    return {
      architects: [
        {
          id: 'role-filter',
          icon: 'fas fa-user',
          i18nKey: 'network.filters.architects.role',
          options: [
            { value: '', i18nKey: 'network.filters.architects.role' },
            { value: 'independent', i18nKey: 'network.roles.independent' },
            { value: 'studio', i18nKey: 'network.roles.studio' },
            { value: 'student', i18nKey: 'network.roles.student' }
          ]
        },
        {
          id: 'location-filter',
          icon: 'fas fa-map-marker-alt',
          i18nKey: 'network.filters.architects.location',
          options: [
            { value: '', i18nKey: 'network.filters.architects.location' },
            { value: 'tehran', i18nKey: 'explore.locations.tehran' },
            { value: 'isfahan', i18nKey: 'explore.locations.isfahan' },
            { value: 'shiraz', i18nKey: 'explore.locations.shiraz' },
            { value: 'yazd', i18nKey: 'explore.locations.yazd' },
            { value: 'tabriz', i18nKey: 'explore.locations.tabriz' },
            { value: 'mashhad', i18nKey: 'explore.locations.mashhad' }
          ]
        },
        {
          id: 'affiliation-filter',
          icon: 'fas fa-building',
          i18nKey: 'network.filters.architects.affiliation',
          options: [
            { value: '', i18nKey: 'network.filters.architects.affiliation' }
            // Affiliations will be loaded dynamically
          ]
        },
        {
          id: 'experience-filter',
          icon: 'fas fa-star',
          i18nKey: 'network.filters.architects.experience',
          options: [
            { value: '', i18nKey: 'network.filters.architects.experience' },
            { value: '0-5', label: '0-5 years' },
            { value: '5-10', label: '5-10 years' },
            { value: '10-20', label: '10-20 years' },
            { value: '20+', label: '20+ years' }
          ]
        }
      ],
      brands: [
        {
          id: 'category-filter',
          icon: 'fas fa-tag',
          i18nKey: 'network.filters.brands.category',
          options: [
            { value: '', i18nKey: 'network.filters.brands.category' },
            { value: 'materials', i18nKey: 'network.categories.materials' },
            { value: 'furniture', i18nKey: 'network.categories.furniture' },
            { value: 'lighting', i18nKey: 'network.categories.lighting' },
            { value: 'construction', i18nKey: 'network.categories.construction' },
            { value: 'services', i18nKey: 'network.categories.services' }
          ]
        },
        {
          id: 'location-filter',
          icon: 'fas fa-map-marker-alt',
          i18nKey: 'network.filters.brands.location',
          options: [
            { value: '', i18nKey: 'network.filters.brands.location' },
            { value: 'tehran', i18nKey: 'explore.locations.tehran' },
            { value: 'isfahan', i18nKey: 'explore.locations.isfahan' },
            { value: 'shiraz', i18nKey: 'explore.locations.shiraz' },
            { value: 'yazd', i18nKey: 'explore.locations.yazd' },
            { value: 'tabriz', i18nKey: 'explore.locations.tabriz' },
            { value: 'mashhad', i18nKey: 'explore.locations.mashhad' }
          ]
        },
        {
          id: 'linked-projects-filter',
          icon: 'fas fa-link',
          i18nKey: 'network.filters.brands.linkedProjects',
          options: [
            { value: '', i18nKey: 'network.filters.brands.linkedProjects' }
            // Projects will be loaded dynamically
          ]
        }
      ],
      events: [
        {
          id: 'type-filter',
          icon: 'fas fa-calendar',
          i18nKey: 'network.filters.events.type',
          options: [
            { value: '', i18nKey: 'network.filters.events.type' },
            { value: 'competition', i18nKey: 'network.eventTypes.competition' },
            { value: 'workshop', i18nKey: 'network.eventTypes.workshop' },
            { value: 'exhibition', i18nKey: 'network.eventTypes.exhibition' },
            { value: 'opportunity', i18nKey: 'network.eventTypes.opportunity' }
          ]
        },
        {
          id: 'date-filter',
          icon: 'fas fa-calendar-alt',
          i18nKey: 'network.filters.events.date',
          options: [
            { value: '', i18nKey: 'network.filters.events.date' },
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'this-month', label: 'This Month' },
            { value: 'past', label: 'Past Events' }
          ]
        },
        {
          id: 'location-filter',
          icon: 'fas fa-map-marker-alt',
          i18nKey: 'network.filters.events.location',
          options: [
            { value: '', i18nKey: 'network.filters.events.location' },
            { value: 'tehran', i18nKey: 'explore.locations.tehran' },
            { value: 'isfahan', i18nKey: 'explore.locations.isfahan' },
            { value: 'shiraz', i18nKey: 'explore.locations.shiraz' },
            { value: 'yazd', i18nKey: 'explore.locations.yazd' },
            { value: 'online', label: 'Online' },
            { value: 'international', label: 'International' }
          ]
        },
        {
          id: 'organizer-filter',
          icon: 'fas fa-users',
          i18nKey: 'network.filters.events.organizer',
          options: [
            { value: '', i18nKey: 'network.filters.events.organizer' },
            { value: 'kooche', label: 'Kooche Magazine' }
          ]
        }
      ]
    };
  }

  async loadContent() {
    try {
      // Load network page HTML content
      const response = await fetch('../src/pages/network/network.html');
      if (!response.ok) {
        throw new Error(`Failed to load network content: ${response.status}`);
      }
      
      const networkHtml = await response.text();
      return networkHtml;
    } catch (error) {
      console.error('Error loading network content:', error);  
      return this.getFallbackContent();
    }
  }

  getFallbackContent() {
    return `
      <div class="network-page">
        <div class="page-header">
          <h1 class="page-title">Network</h1>
          <p class="page-subtitle">Integrating people, projects, and industries into one architectural network.</p>
        </div>
        <div class="placeholder-content">
          <p>Network content is being loaded...</p>
        </div>
      </div>
    `;
  }

  async initializePage() {
    console.log('Network page initialized');
    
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
    
    this.initializeSubsections();
    this.initializeFilters();
    
    // Load initial content
    this.loadSubsectionContent(this.currentSubsection);
    
    // Listen for language changes
    document.addEventListener('languageChanged', (e) => {
      this.currentLanguage = e.detail.language;
      this.refreshCurrentView();
    });
  }

  initializeSubsections() {
    const subsectionBtns = document.querySelectorAll('.subsection-btn');
    
    subsectionBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        subsectionBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        e.target.classList.add('active');
        
        // Get subsection
        this.currentSubsection = e.target.getAttribute('data-subsection');
        
        // Load appropriate filters for this subsection
        this.loadFiltersForSubsection(this.currentSubsection);
        
        // Load subsection content
        this.loadSubsectionContent(this.currentSubsection);
      });
    });
  }

  loadFiltersForSubsection(subsection) {
    const filtersRow = document.getElementById('filters-row');
    if (!filtersRow) {
      console.error('Filters row not found');
      return;
    }

    const filterConfig = this.filterConfigs[subsection];
    if (!filterConfig) {
      console.error('No filter config found for subsection:', subsection);
      return;
    }

    // Clear existing filters
    filtersRow.innerHTML = '';

    // Create filters based on configuration
    filterConfig.forEach(filter => {
      const filterItem = document.createElement('div');
      filterItem.className = 'filter-item';

      const icon = document.createElement('i');
      icon.className = `${filter.icon} filter-icon`;
      filterItem.appendChild(icon);

      const select = document.createElement('select');
      select.className = 'glass-filter-select';
      select.id = filter.id;

      filter.options.forEach((option, index) => {
        const optionEl = document.createElement('option');
        optionEl.value = option.value;
        
        if (option.i18nKey) {
          optionEl.setAttribute('data-i18n', option.i18nKey);
          // Get translated text if available
          const translatedText = this.getTranslation(option.i18nKey);
          
          // For the first option (empty value), ensure it shows the filter title
          if (index === 0 && option.value === '') {
            // Extract the last part of i18nKey as fallback
            const keyParts = option.i18nKey.split('.');
            const fallbackText = keyParts[keyParts.length - 1].charAt(0).toUpperCase() + keyParts[keyParts.length - 1].slice(1);
            optionEl.textContent = translatedText || option.label || fallbackText;
            
            // Make sure first option is disabled and selected by default
            optionEl.disabled = false;
            optionEl.selected = true;
          } else {
            optionEl.textContent = translatedText || option.label || option.value;
          }
        } else if (option.label) {
          optionEl.textContent = option.label;
        } else {
          optionEl.textContent = option.value;
        }
        
        select.appendChild(optionEl);
      });

      // Add change event listener
      select.addEventListener('change', () => {
        this.applyFilters();
      });

      filterItem.appendChild(select);
      filtersRow.appendChild(filterItem);
    });

    // Re-apply translations after filters are rendered
    requestAnimationFrame(() => {
      if (window.i18n && window.i18n.translatePage) {
        window.i18n.translatePage();
      }
      // Also manually update select values to show correct translation
      requestAnimationFrame(() => {
        this.updateFilterTranslations();
      });
    });
  }

  getTranslation(key) {
    // Try to get translation from global i18n if available
    if (window.i18n && window.i18n.getString) {
      const translation = window.i18n.getString(key);
      // Check if translation is valid and not the key itself
      if (translation && translation !== key) {
        return translation;
      }
    }
    
    // Fallback to window.i18n.t if available (alternative API)
    if (window.i18n && window.i18n.t) {
      const translation = window.i18n.t(key);
      if (translation && translation !== key) {
        return translation;
      }
    }
    
    // Fallback: try to get from strings directly
    if (window.i18n && window.i18n.strings) {
      const currentLang = window.i18n.currentLanguage || document.documentElement.lang || 'en';
      const keys = key.split('.');
      let value = window.i18n.strings[currentLang];
      
      // Try current language first
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          value = null;
          break;
        }
      }
      
      if (typeof value === 'string') {
        return value;
      }
      
      // Fallback to English
      value = window.i18n.strings.en;
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          return null;
        }
      }
      
      if (typeof value === 'string') {
        return value;
      }
    }
    
    return null;
  }

  updateFilterTranslations() {
    // Manually update all select options with translations
    const selects = document.querySelectorAll('.glass-filter-select');
    selects.forEach(select => {
      const options = select.querySelectorAll('option[data-i18n]');
      options.forEach(option => {
        const i18nKey = option.getAttribute('data-i18n');
        if (i18nKey) {
          const translatedText = this.getTranslation(i18nKey);
          if (translatedText) {
            option.textContent = translatedText;
          }
        }
      });
    });
  }

  initializeFilters() {
    // Load filters for the initial subsection
    this.loadFiltersForSubsection(this.currentSubsection);
  }

  loadSubsectionContent(subsection) {
    console.log(`Loading ${subsection} content...`);
    
    switch(subsection) {
      case 'architects':
        this.displayArchitects();
        break;
      case 'brands':
        this.displayBrands();
        break;
      case 'events':
        this.displayEvents();
        break;
      default:
        console.log('Unknown subsection:', subsection);
    }
  }

  displayArchitects() {
    const resultsContainer = document.getElementById('network-results');
    if (!resultsContainer) return;

    const resultsGrid = resultsContainer.querySelector('.results-grid');
    if (!resultsGrid) return;

    const isRTL = this.currentLanguage === 'fa';
    const title = isRTL ? 'معماران و دفاتر' : 'Architects & Studios';
    const description = isRTL ? 'معماران، دفاتر و دانشجویان معماری به زودی در اینجا نمایش داده خواهند شد' : 'Architects, studios, and students will appear here soon';

    resultsGrid.innerHTML = `
      <div class="placeholder-card">
        <div class="placeholder-image"></div>
        <div class="placeholder-content">
          <h3>${title}</h3>
          <p>${description}</p>
        </div>
      </div>
    `;
  }

  displayBrands() {
    const resultsContainer = document.getElementById('network-results');
    if (!resultsContainer) return;

    const resultsGrid = resultsContainer.querySelector('.results-grid');
    if (!resultsGrid) return;

    const isRTL = this.currentLanguage === 'fa';
    const title = isRTL ? 'برندها، شرکت‌ها و صنایع' : 'Brands, Companies & Industry';
    const description = isRTL ? 'برندها، شرکت‌ها و تولیدکنندگان به زودی در اینجا نمایش داده خواهند شد' : 'Brands, companies, and manufacturers will appear here soon';

    resultsGrid.innerHTML = `
      <div class="placeholder-card">
        <div class="placeholder-image"></div>
        <div class="placeholder-content">
          <h3>${title}</h3>
          <p>${description}</p>
        </div>
      </div>
    `;
  }

  displayEvents() {
    const resultsContainer = document.getElementById('network-results');
    if (!resultsContainer) return;

    const resultsGrid = resultsContainer.querySelector('.results-grid');
    if (!resultsGrid) return;

    // Display actual event cards
    resultsGrid.innerHTML = `
      <!-- Event Card: Kooche Competition -->
      <article class="event-card" data-type="competition" data-location="yazd" data-organizer="kooche">
        <div class="event-image">
          <img src="assets/images/events/01-Post.jpg" alt="خانه دوست کجاست">
          <div class="event-badge">مسابقه</div>
        </div>
        <div class="event-content">
          <div class="event-meta">
            <span class="event-date">
              <i class="far fa-calendar"></i>
              مهلت: 20 آبان 1404
            </span>
            <span class="event-location">
              <i class="fas fa-map-marker-alt"></i>
              یزد
            </span>
          </div>
          <h3 class="event-title">پنجمین دوره مسابقه طراحی معماری «خانه دوست کجاست؟»</h3>
          <p class="event-description">
            طراحی معماری یک خانه با توجه به شرایط، ظرفیت‌ها و محدودیت‌های معاصر و در تعامل با محلۀ
            تاریخی «چهارسوق» یزد
          </p>
          <div class="event-organizer">
            <i class="fas fa-building"></i>
            برگزارکننده: نشریه کوچه باغ هنر و اندیشه
          </div>
          <a href="https://kooche.org/?p=20043" target="_blank" class="event-link">
            اطلاعات بیشتر و ثبت‌نام
            <i class="fas fa-arrow-left"></i>
          </a>
        </div>
      </article>
    `;
    
    // Refresh global image blur effect after content is added
    setTimeout(() => {
      if (window.globalImageBlur && window.globalImageBlur.refresh) {
        window.globalImageBlur.refresh();
      }
    }, 100);
  }

  applyFilters() {
    console.log('Applying filters for subsection:', this.currentSubsection);
    
    switch(this.currentSubsection) {
      case 'architects':
        this.applyArchitectsFilters();
        break;
      case 'brands':
        this.applyBrandsFilters();
        break;
      case 'events':
        this.applyEventsFilters();
        break;
      default:
        console.log('No filters available for subsection:', this.currentSubsection);
    }
  }

  applyArchitectsFilters() {
    // Placeholder for architects filters
    console.log('Architects filters applied');
    // When you have architects data, implement filtering logic here
  }

  applyBrandsFilters() {
    // Placeholder for brands filters
    console.log('Brands filters applied');
    // When you have brands data, implement filtering logic here
  }

  applyEventsFilters() {
    console.log('Events filters applied');
    
    const typeFilter = document.getElementById('type-filter')?.value || '';
    const dateFilter = document.getElementById('date-filter')?.value || '';
    const locationFilter = document.getElementById('location-filter')?.value || '';
    const organizerFilter = document.getElementById('organizer-filter')?.value || '';

    const eventCards = document.querySelectorAll('.event-card');

    eventCards.forEach(card => {
      const cardType = card.dataset.type || '';
      const cardLocation = card.dataset.location || '';
      const cardOrganizer = card.dataset.organizer || '';

      let show = true;

      if (typeFilter && cardType !== typeFilter) {
        show = false;
      }

      if (locationFilter && cardLocation !== locationFilter) {
        show = false;
      }

      if (organizerFilter && cardOrganizer !== organizerFilter) {
        show = false;
      }

      card.style.display = show ? 'flex' : 'none';
    });
  }

  refreshCurrentView() {
    // Update current language
    this.currentLanguage = document.documentElement.lang || 'en';
    // Reload filters to update translations
    this.loadFiltersForSubsection(this.currentSubsection);
    // Reload content
    this.loadSubsectionContent(this.currentSubsection);
  }

  destroy() {
    console.log('Network page destroyed');
  }
}

export default NetworkPage;

