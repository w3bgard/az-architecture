// Explore page functionality
import ImageKit from '../config/imagekit.js';

export class ExplorePage {
  constructor() {
    this.isLoaded = false;
    this.currentSubsection = 'contemporary';
    this.heritageData = [];
    this.contemporaryData = [];
    this.filteredData = [];
    this.currentLanguage = document.documentElement.lang || 'en';
    this.filterConfigs = this.getFilterConfigs();
    this.currentViewMode = 'large'; // Default view mode
  }

  getFilterConfigs() {
    return {
      contemporary: [
        {
          id: 'year-filter',
          icon: 'fas fa-calendar',
          i18nKey: 'explore.filters.contemporary.year',
          options: [
            { value: '', i18nKey: 'explore.filters.contemporary.year' },
            { value: '2024', label: '2024' },
            { value: '2023', label: '2023' },
            { value: '2022', label: '2022' },
            { value: '2021', label: '2021' },
            { value: '2020', label: '2020' },
            { value: '2019', label: '2019' },
            { value: '2018', label: '2018' }
          ]
        },
        {
          id: 'location-filter',
          icon: 'fas fa-map-marker-alt',
          i18nKey: 'explore.filters.contemporary.location',
          options: [
            { value: '', i18nKey: 'explore.filters.contemporary.location' },
            { value: 'tehran', i18nKey: 'explore.locations.tehran' },
            { value: 'isfahan', i18nKey: 'explore.locations.isfahan' },
            { value: 'shiraz', i18nKey: 'explore.locations.shiraz' },
            { value: 'yazd', i18nKey: 'explore.locations.yazd' },
            { value: 'tabriz', i18nKey: 'explore.locations.tabriz' },
            { value: 'mashhad', i18nKey: 'explore.locations.mashhad' }
          ]
        },
        {
          id: 'architect-filter',
          icon: 'fas fa-user',
          i18nKey: 'explore.filters.contemporary.architect',
          options: [
            { value: '', i18nKey: 'explore.filters.contemporary.architect' }
            // Architects will be loaded dynamically
          ]
        }
      ],
      heritage: [
        {
          id: 'era-filter',
          icon: 'fas fa-history',
          i18nKey: 'explore.filters.heritage.era',
          options: [
            { value: '', i18nKey: 'explore.filters.heritage.era' },
            { value: 'pre-islamic', i18nKey: 'explore.eras.preIslamic' },
            { value: 'early-islamic', i18nKey: 'explore.eras.earlyIslamic' },
            { value: 'seljuk', i18nKey: 'explore.eras.seljuk' },
            { value: 'ilkhanid', i18nKey: 'explore.eras.ilkhanid' },
            { value: 'timurid', i18nKey: 'explore.eras.timurid' },
            { value: 'safavid', i18nKey: 'explore.eras.safavid' },
            { value: 'qajar', i18nKey: 'explore.eras.qajar' },
            { value: 'pahlavi', i18nKey: 'explore.eras.pahlavi' }
          ]
        },
        {
          id: 'location-filter',
          icon: 'fas fa-map-marker-alt',
          i18nKey: 'explore.filters.heritage.location',
          options: [
            { value: '', i18nKey: 'explore.filters.heritage.location' },
            { value: 'tehran', i18nKey: 'explore.locations.tehran' },
            { value: 'isfahan', i18nKey: 'explore.locations.isfahan' },
            { value: 'shiraz', i18nKey: 'explore.locations.shiraz' },
            { value: 'yazd', i18nKey: 'explore.locations.yazd' },
            { value: 'tabriz', i18nKey: 'explore.locations.tabriz' },
            { value: 'mashhad', i18nKey: 'explore.locations.mashhad' }
          ]
        },
        {
          id: 'building-type-filter',
          icon: 'fas fa-building',
          i18nKey: 'explore.filters.heritage.buildingType',
          options: [
            { value: '', i18nKey: 'explore.filters.heritage.buildingType' },
            { value: 'mosque', i18nKey: 'explore.buildingTypes.mosque' },
            { value: 'palace', i18nKey: 'explore.buildingTypes.palace' },
            { value: 'caravanserai', i18nKey: 'explore.buildingTypes.caravanserai' },
            { value: 'bazaar', i18nKey: 'explore.buildingTypes.bazaar' },
            { value: 'house', i18nKey: 'explore.buildingTypes.house' },
            { value: 'garden', i18nKey: 'explore.buildingTypes.garden' },
            { value: 'tomb', i18nKey: 'explore.buildingTypes.tomb' },
            { value: 'bridge', i18nKey: 'explore.buildingTypes.bridge' }
          ]
        },
        {
          id: 'preservation-filter',
          icon: 'fas fa-shield-alt',
          i18nKey: 'explore.filters.heritage.preservation',
          options: [
            { value: '', i18nKey: 'explore.filters.heritage.preservation' },
            { value: 'unesco', i18nKey: 'explore.preservation.unesco' },
            { value: 'national', i18nKey: 'explore.preservation.national' },
            { value: 'under-review', i18nKey: 'explore.preservation.underReview' }
          ]
        }
      ],
      research: [
        {
          id: 'topic-filter',
          icon: 'fas fa-book',
          i18nKey: 'explore.filters.research.topic',
          options: [
            { value: '', i18nKey: 'explore.filters.research.topic' },
            { value: 'urbanism', i18nKey: 'explore.topics.urbanism' },
            { value: 'heritage', i18nKey: 'explore.topics.heritage' },
            { value: 'contemporary', i18nKey: 'explore.topics.contemporary' },
            { value: 'theory', i18nKey: 'explore.topics.theory' },
            { value: 'technology', i18nKey: 'explore.topics.technology' },
            { value: 'sustainability', i18nKey: 'explore.topics.sustainability' }
          ]
        },
        {
          id: 'author-filter',
          icon: 'fas fa-user-edit',
          i18nKey: 'explore.filters.research.author',
          options: [
            { value: '', i18nKey: 'explore.filters.research.author' }
            // Authors will be loaded dynamically
          ]
        },
        {
          id: 'institution-filter',
          icon: 'fas fa-university',
          i18nKey: 'explore.filters.research.institution',
          options: [
            { value: '', i18nKey: 'explore.filters.research.institution' }
            // Institutions will be loaded dynamically
          ]
        },
        {
          id: 'publication-year-filter',
          icon: 'fas fa-calendar-alt',
          i18nKey: 'explore.filters.research.publicationYear',
          options: [
            { value: '', i18nKey: 'explore.filters.research.publicationYear' },
            { value: '2024', label: '2024' },
            { value: '2023', label: '2023' },
            { value: '2022', label: '2022' },
            { value: '2021', label: '2021' },
            { value: '2020', label: '2020' }
          ]
        }
      ]
    };
  }

  async loadContent() {
    try {
      // Load archive page HTML content
      const response = await fetch('/src/pages/explore/explore.html');
      if (!response.ok) {
        throw new Error(`Failed to load explore content: ${response.status}`);
      }
      
      const exploreHtml = await response.text();
      return exploreHtml;
    } catch (error) {
      console.error('Error loading explore content:', error);  
      return this.getFallbackContent();
    }
  }

  getFallbackContent() {
    return `
      <div class="explore-page">
        <div class="page-header">
          <h1 class="page-title">Explore</h1>
          <p class="page-subtitle">Discover Iranian architecture through projects, research, and cultural archives.</p>
        </div>
        <div class="placeholder-content">
          <p>Explore content is being loaded...</p>
        </div>
      </div>
    `;
  }

  async initializePage() {
    console.log('Explore page initialized');
    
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
    
    // Load project data
    await Promise.all([
      this.loadHeritageData(),
      this.loadContemporaryData()
    ]);
    
    this.initializeSubsections();
    this.initializeFilters();
    this.initializeViewModeControls();
    
    // Load initial content
    this.loadSubsectionContent(this.currentSubsection);
    
    // Listen for language changes
    document.addEventListener('languageChanged', (e) => {
      this.currentLanguage = e.detail.language;
      this.refreshCurrentView();
    });
  }

  async loadHeritageData() {
    try {
      const response = await fetch('/data/heritage-projects.json');
      if (!response.ok) {
        throw new Error(`Failed to load heritage data: ${response.status}`);
      }
      
      const data = await response.json();
      this.heritageData = data.heritage || [];
      
      console.log('Heritage data loaded:', this.heritageData.length, 'items');
    } catch (error) {
      console.error('Error loading heritage data:', error);
      this.heritageData = [];
    }
  }

  async loadContemporaryData() {
    try {
      const response = await fetch('/data/contemporary-projects.json');
      if (!response.ok) {
        throw new Error(`Failed to load contemporary data: ${response.status}`);
      }
      
      const data = await response.json();
      this.contemporaryData = data.contemporary || [];
      
      console.log('Contemporary data loaded:', this.contemporaryData.length, 'items');
    } catch (error) {
      console.error('Error loading contemporary data:', error);
      this.contemporaryData = [];
    }
  }

  /**
   * Get cover image URL for a project using ImageKit
   * @param {Object} project - Project object
   * @returns {string} Cover image URL
   */
  getProjectCoverUrl(project) {
    // If project has folderPath, use ImageKit
    if (project.folderPath) {
      return ImageKit.getCover(project.folderPath, 'card');
    }
    
    // Fallback to legacy cover path
    if (project.cover) {
      return ImageKit.convertLegacy(project.cover, 'card');
    }
    
    // Fallback to images.hero
    if (project.images && project.images.hero) {
      return ImageKit.convertLegacy(project.images.hero, 'card');
    }
    
    return '';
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
            // Extract the last part of i18nKey as fallback (e.g., "era" from "explore.filters.heritage.era")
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

  initializeViewModeControls() {
    const viewModeBtns = document.querySelectorAll('.view-mode-btn');
    
    viewModeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        viewModeBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        e.target.classList.add('active');
        
        // Get view mode
        const viewMode = e.target.getAttribute('data-view-mode');
        
        // Change view mode
        this.changeViewMode(viewMode);
      });
    });
    
    // Set initial view mode
    this.changeViewMode(this.currentViewMode);
  }

  changeViewMode(viewMode) {
    this.currentViewMode = viewMode;
    
    // Get results grid
    const resultsGrid = document.querySelector('.results-grid');
    if (!resultsGrid) return;
    
    // Update data-view-mode attribute
    resultsGrid.setAttribute('data-view-mode', viewMode);
    
    console.log(`View mode changed to: ${viewMode}`);
  }

  loadSubsectionContent(subsection) {
    console.log(`Loading ${subsection} content...`);
    
    switch(subsection) {
      case 'heritage':
        // Reset filters and display heritage items
        this.filteredData = [...this.heritageData];
        this.displayHeritageItems();
        break;
      case 'contemporary':
        this.filteredData = [...this.contemporaryData];
        this.displayContemporaryProjects();
        break;
      case 'research':
        this.displayResearch();
        break;
      default:
        console.log('Unknown subsection:', subsection);
    }
  }

  displayHeritageItems() {
    const resultsContainer = document.getElementById('explore-results');
    if (!resultsContainer) {
      console.error('Results container not found');
      return;
    }

    const resultsGrid = resultsContainer.querySelector('.results-grid');
    if (!resultsGrid) {
      console.error('Results grid not found');
      return;
    }

    // Check if data is loaded
    if (this.heritageData.length === 0) {
      resultsGrid.innerHTML = `
        <div class="no-results">
          <p>Loading heritage items...</p>
        </div>
      `;
      return;
    }

    if (this.filteredData.length === 0) {
      resultsGrid.innerHTML = `
        <div class="no-results">
          <p>No heritage items found matching the current filters.</p>
        </div>
      `;
      return;
    }

    // Generate heritage cards
    console.log('Displaying', this.filteredData.length, 'heritage cards');
    resultsGrid.innerHTML = this.filteredData.map(item => this.createProjectCard(item, 'heritage')).join('');
    
    // Add click handlers to project cards for navigation
    this.addProjectCardClickHandlers();
    
    // Refresh global image blur effect after cards are added
    setTimeout(() => {
      if (window.globalImageBlur && window.globalImageBlur.refresh) {
        window.globalImageBlur.refresh();
      }
    }, 100);
  }

  /**
   * Add click handlers to project card view buttons to navigate to project detail page
   * and initialize circular glass cursor for image hover
   */
  addProjectCardClickHandlers() {
    const viewButtons = document.querySelectorAll('.project-view-btn');
    
    viewButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const slug = btn.dataset.slug;
        const projectType = btn.dataset.projectType;
        if (slug && projectType) {
          // Navigate to project detail page
          window.location.hash = `#${projectType}/${slug}`;
        }
      });
    });

    // Initialize circular glass cursor for project card images
    this.initializeImageCursor();
  }

  /**
   * Initialize circular glass cursor that follows mouse on project card images
   */
  initializeImageCursor() {
    const projectImages = document.querySelectorAll('.project-card-image');
    
    projectImages.forEach(image => {
      const cursor = image.querySelector('.project-card-cursor');
      if (!cursor) return;

      // Mouse enter - show cursor
      image.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
      });

      // Mouse leave - hide cursor
      image.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
      });

      // Mouse move - update cursor position
      image.addEventListener('mousemove', (e) => {
        const rect = image.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;
      });

      // Click on image to navigate
      image.addEventListener('click', (e) => {
        // Don't navigate if clicking on the cursor itself (though cursor has pointer-events: none)
        const slug = image.dataset.slug;
        const projectType = image.dataset.projectType;
        if (slug && projectType) {
          window.location.hash = `#${projectType}/${slug}`;
        }
      });
    });
  }

  /**
   * Create a unified project card for both heritage and contemporary projects
   * @param {Object} item - Project data
   * @param {string} projectType - 'heritage' or 'contemporary'
   * @returns {string} HTML string for the card
   */
  createProjectCard(item, projectType) {
    const isRTL = this.currentLanguage === 'fa';
    const title = isRTL ? (item.title_fa || item.title_en || item.title) : (item.title_en || item.title_fa || item.title);
    
    // Handle location - can be string or object
    let location = '';
    if (typeof item.location === 'object') {
      location = isRTL ? (item.location.city_fa || item.location.city_en) : (item.location.city_en || item.location.city_fa);
    } else {
      location = isRTL ? (item.location_fa || item.location) : (item.location_en || item.location);
    }
    
    // Handle type - can be string or object
    let type = '';
    if (typeof item.type === 'object') {
      type = isRTL ? (item.type.type_fa || item.type.type_en) : (item.type.type_en || item.type.type_fa);
    } else {
      type = isRTL ? (item.type_fa || item.type) : (item.type_en || item.type);
    }
    
    // Handle description - can be string or object
    let description = '';
    if (typeof item.description === 'object') {
      description = isRTL ? (item.description.short_fa || item.description.long_fa || item.description.short_en) : 
                           (item.description.short_en || item.description.long_en || item.description.short_fa);
    } else {
      description = isRTL ? (item.description_fa || item.description) : (item.description_en || item.description);
    }
    
    // Get slug for navigation
    const slug = item.slug || item.id;
    
    // Get cover image using ImageKit
    const coverUrl = this.getProjectCoverUrl(item);

    // Build meta items based on project type
    let metaItems = '';

    if (projectType === 'heritage') {
      let period = '';
      if (typeof item.era === 'object') {
        period = isRTL ? (item.era.period_fa || item.era.period_en) : (item.era.period_en || item.era.period_fa);
      } else {
        period = item.period || '';
      }

      metaItems = `
        ${type ? `<span class="project-card-meta-item project-type-badge"><i class="fas fa-landmark"></i> ${type}</span>` : ''}
        ${location ? `<span class="project-card-meta-item project-card-location"><i class="fas fa-map-marker-alt"></i> ${location}</span>` : ''}
        ${period ? `<span class="project-card-meta-item project-year-badge"><i class="fas fa-clock"></i> ${period}</span>` : ''}
      `;
    } else {
      let architectInfo = '';
      if (item.studio) {
        architectInfo = isRTL ? (item.studio.name_fa || item.studio.name_en) : (item.studio.name_en || item.studio.name_fa);
      } else if (item.architect) {
        architectInfo = isRTL ? (item.architect.name_fa || item.architect.name_en) : (item.architect.name_en || item.architect.name_fa);
      }

      const year = item.completion_year || item.year || '';

      metaItems = `
        ${architectInfo ? `<span class="project-card-meta-item project-card-architect"><i class="fas fa-user"></i> ${architectInfo}</span>` : ''}
        ${type ? `<span class="project-card-meta-item project-type-badge"><i class="fas fa-building"></i> ${type}</span>` : ''}
        ${location ? `<span class="project-card-meta-item project-card-location"><i class="fas fa-map-marker-alt"></i> ${location}</span>` : ''}
        ${year ? `<span class="project-card-meta-item project-year-badge"><i class="fas fa-calendar"></i> ${year}</span>` : ''}
      `;
    }

    const tags = (item.tags || []).slice(0, 4).map(tag => `<span class="project-tag">${tag}</span>`).join('');

    return `
      <div class="project-card" data-id="${item.id}" data-slug="${slug}" data-project-type="${projectType}">
        <!-- Single centered column: title → meta row → image → tags -->
        <div class="project-card-center">
          <h3 class="project-card-title">${title}</h3>
          <div class="project-card-meta-row">
            ${metaItems}
          </div>
          <div class="project-card-image" style="background-image: url('${coverUrl}')" data-slug="${slug}" data-project-type="${projectType}">
            <div class="project-card-cursor">
              <div class="project-card-cursor-content">
                <i class="fas fa-arrow-right"></i>
              </div>
            </div>
          </div>
          ${tags ? `<div class="project-card-tags">${tags}</div>` : ''}
        </div>
      </div>
    `;
  }

  displayContemporaryProjects() {
    const resultsContainer = document.getElementById('explore-results');
    if (!resultsContainer) return;

    const resultsGrid = resultsContainer.querySelector('.results-grid');
    if (!resultsGrid) return;

    // Check if data is loaded
    if (this.contemporaryData.length === 0) {
      resultsGrid.innerHTML = `
        <div class="no-results">
          <p>Loading contemporary projects...</p>
        </div>
      `;
      return;
    }

    if (this.filteredData.length === 0) {
      resultsGrid.innerHTML = `
        <div class="no-results">
          <p>No contemporary projects found matching the current filters.</p>
        </div>
      `;
      return;
    }

    // Generate contemporary cards using unified project card
    console.log('Displaying', this.filteredData.length, 'contemporary cards');
    resultsGrid.innerHTML = this.filteredData.map(item => this.createProjectCard(item, 'contemporary')).join('');
    
    // Add click handlers
    this.addProjectCardClickHandlers();
    
    // Refresh global image blur effect after cards are added
    setTimeout(() => {
      if (window.globalImageBlur && window.globalImageBlur.refresh) {
        window.globalImageBlur.refresh();
      }
    }, 100);
  }

  displayResearch() {
    const resultsContainer = document.getElementById('explore-results');
    if (!resultsContainer) return;

    const resultsGrid = resultsContainer.querySelector('.results-grid');
    if (!resultsGrid) return;

    const isRTL = this.currentLanguage === 'fa';
    const title = isRTL ? 'پژوهش‌ها و تحلیل‌ها' : 'Research & Insights';
    const description = isRTL ? 'پژوهش‌ها و تحلیل‌ها به زودی در اینجا نمایش داده خواهند شد' : 'Research and insights will appear here soon';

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

  applyFilters() {
    console.log('Applying filters for subsection:', this.currentSubsection);
    
    switch(this.currentSubsection) {
      case 'heritage':
        this.applyHeritageFilters();
        break;
      case 'contemporary':
        this.applyContemporaryFilters();
        break;
      case 'research':
        this.applyResearchFilters();
        break;
      default:
        console.log('No filters available for subsection:', this.currentSubsection);
    }
  }

  applyHeritageFilters() {
    const eraFilter = document.getElementById('era-filter')?.value.toLowerCase();
    const locationFilter = document.getElementById('location-filter')?.value.toLowerCase();
    const buildingTypeFilter = document.getElementById('building-type-filter')?.value.toLowerCase();
    const preservationFilter = document.getElementById('preservation-filter')?.value.toLowerCase();

    this.filteredData = this.heritageData.filter(item => {
      // Era filter
      if (eraFilter && item.era) {
        const itemEra = typeof item.era === 'object' 
          ? (item.era.period_en || item.era.period_fa || '').toLowerCase()
          : item.era.toLowerCase();
        if (!itemEra.includes(eraFilter)) return false;
      }

      // Location filter
      if (locationFilter) {
        let locationMatch = false;
        if (typeof item.location === 'object') {
          locationMatch = 
            (item.location.city_en && item.location.city_en.toLowerCase().includes(locationFilter)) ||
            (item.location.city_fa && item.location.city_fa.includes(locationFilter));
        } else {
          locationMatch = 
            (item.location_en && item.location_en.toLowerCase().includes(locationFilter)) ||
            (item.location_fa && item.location_fa.includes(locationFilter));
        }
        if (!locationMatch) return false;
      }

      // Building Type filter
      if (buildingTypeFilter) {
        let typeMatch = false;
        if (typeof item.type === 'object') {
          typeMatch = 
            (item.type.category && item.type.category.toLowerCase().includes(buildingTypeFilter)) ||
            (item.type.type_en && item.type.type_en.toLowerCase().includes(buildingTypeFilter)) ||
            (item.type.type_fa && item.type.type_fa.includes(buildingTypeFilter));
        } else {
          typeMatch = 
            (item.type_en && item.type_en.toLowerCase().includes(buildingTypeFilter)) ||
            (item.type_fa && item.type_fa.includes(buildingTypeFilter)) ||
            (item.buildingType && item.buildingType.toLowerCase().includes(buildingTypeFilter));
        }
        if (!typeMatch) return false;
      }

      // Preservation Status filter
      if (preservationFilter) {
        let preservationMatch = false;
        if (typeof item.preservation === 'object') {
          preservationMatch = 
            (item.preservation.registration_en && item.preservation.registration_en.toLowerCase().includes(preservationFilter)) ||
            (item.preservation.registration_fa && item.preservation.registration_fa.includes(preservationFilter));
        } else {
          preservationMatch = 
            (item.preservation && item.preservation.toLowerCase().includes(preservationFilter)) ||
            (item.preservationStatus && item.preservationStatus.toLowerCase().includes(preservationFilter));
        }
        if (!preservationMatch) return false;
      }

      return true;
    });

    console.log(`Heritage filtered: ${this.filteredData.length} items out of ${this.heritageData.length}`);
    this.displayHeritageItems();
  }

  applyContemporaryFilters() {
    const yearFilter = document.getElementById('year-filter')?.value;
    const locationFilter = document.getElementById('location-filter')?.value.toLowerCase();
    const architectFilter = document.getElementById('architect-filter')?.value.toLowerCase();

    this.filteredData = this.contemporaryData.filter(item => {
      // Year filter
      if (yearFilter) {
        const itemYear = item.completion_year || item.year;
        if (String(itemYear) !== yearFilter) return false;
      }

      // Location filter
      if (locationFilter) {
        let locationMatch = false;
        if (typeof item.location === 'object') {
          locationMatch = 
            (item.location.city_en && item.location.city_en.toLowerCase().includes(locationFilter)) ||
            (item.location.city_fa && item.location.city_fa.includes(locationFilter));
        } else {
          locationMatch = item.location && item.location.toLowerCase().includes(locationFilter);
        }
        if (!locationMatch) return false;
      }

      // Architect filter
      if (architectFilter) {
        let architectMatch = false;
        if (item.architect) {
          if (typeof item.architect === 'object') {
            architectMatch = 
              (item.architect.name_en && item.architect.name_en.toLowerCase().includes(architectFilter)) ||
              (item.architect.name_fa && item.architect.name_fa.includes(architectFilter));
          } else {
            architectMatch = item.architect.toLowerCase().includes(architectFilter);
          }
        }
        if (item.studio && !architectMatch) {
          if (typeof item.studio === 'object') {
            architectMatch = 
              (item.studio.name_en && item.studio.name_en.toLowerCase().includes(architectFilter)) ||
              (item.studio.name_fa && item.studio.name_fa.includes(architectFilter));
          } else {
            architectMatch = item.studio.toLowerCase().includes(architectFilter);
          }
        }
        if (!architectMatch) return false;
      }

      return true;
    });

    console.log(`Contemporary filtered: ${this.filteredData.length} items out of ${this.contemporaryData.length}`);
    this.displayContemporaryProjects();
  }

  applyResearchFilters() {
    // Placeholder for research filters
    console.log('Research filters applied');
    // When you have research data, implement filtering logic here
  }

  refreshCurrentView() {
    // Update current language
    this.currentLanguage = document.documentElement.lang || 'en';
    // Reload filters to update translations
    this.loadFiltersForSubsection(this.currentSubsection);
    // Reload content
    this.loadSubsectionContent(this.currentSubsection);
  }

  // Public method to search heritage items (used by search.js)
  searchHeritage(query) {
    if (!query || query.trim() === '') {
      this.filteredData = [...this.heritageData];
      return this.filteredData;
    }

    const searchTerm = query.toLowerCase();
    
    this.filteredData = this.heritageData.filter(item => {
      // Search in titles
      if (item.title_en && item.title_en.toLowerCase().includes(searchTerm)) return true;
      if (item.title_fa && item.title_fa.includes(searchTerm)) return true;
      if (item.title && item.title.toLowerCase().includes(searchTerm)) return true;
      
      // Search in descriptions
      if (typeof item.description === 'object') {
        if (item.description.short_en && item.description.short_en.toLowerCase().includes(searchTerm)) return true;
        if (item.description.short_fa && item.description.short_fa.includes(searchTerm)) return true;
        if (item.description.long_en && item.description.long_en.toLowerCase().includes(searchTerm)) return true;
        if (item.description.long_fa && item.description.long_fa.includes(searchTerm)) return true;
      } else {
        if (item.description_en && item.description_en.toLowerCase().includes(searchTerm)) return true;
        if (item.description_fa && item.description_fa.includes(searchTerm)) return true;
        if (item.description && item.description.toLowerCase().includes(searchTerm)) return true;
      }
      
      // Search in tags
      if (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchTerm))) return true;
      
      // Search in location
      if (typeof item.location === 'object') {
        if (item.location.city_en && item.location.city_en.toLowerCase().includes(searchTerm)) return true;
        if (item.location.city_fa && item.location.city_fa.includes(searchTerm)) return true;
      } else {
        if (item.location_en && item.location_en.toLowerCase().includes(searchTerm)) return true;
        if (item.location_fa && item.location_fa.includes(searchTerm)) return true;
      }
      
      // Search in period/era
      if (typeof item.era === 'object') {
        if (item.era.period_en && item.era.period_en.toLowerCase().includes(searchTerm)) return true;
        if (item.era.period_fa && item.era.period_fa.includes(searchTerm)) return true;
      } else if (item.period && item.period.toLowerCase().includes(searchTerm)) {
        return true;
      }
      
      return false;
    });

    console.log(`Search found ${this.filteredData.length} heritage items for query: "${query}"`);
    return this.filteredData;
  }

  // Public method to search contemporary items
  searchContemporary(query) {
    if (!query || query.trim() === '') {
      this.filteredData = [...this.contemporaryData];
      return this.filteredData;
    }

    const searchTerm = query.toLowerCase();
    
    this.filteredData = this.contemporaryData.filter(item => {
      // Search in titles
      if (item.title_en && item.title_en.toLowerCase().includes(searchTerm)) return true;
      if (item.title_fa && item.title_fa.includes(searchTerm)) return true;
      
      // Search in descriptions
      if (typeof item.description === 'object') {
        if (item.description.short_en && item.description.short_en.toLowerCase().includes(searchTerm)) return true;
        if (item.description.short_fa && item.description.short_fa.includes(searchTerm)) return true;
      }
      
      // Search in architect/studio
      if (item.architect) {
        if (typeof item.architect === 'object') {
          if (item.architect.name_en && item.architect.name_en.toLowerCase().includes(searchTerm)) return true;
          if (item.architect.name_fa && item.architect.name_fa.includes(searchTerm)) return true;
        }
      }
      if (item.studio) {
        if (typeof item.studio === 'object') {
          if (item.studio.name_en && item.studio.name_en.toLowerCase().includes(searchTerm)) return true;
          if (item.studio.name_fa && item.studio.name_fa.includes(searchTerm)) return true;
        }
      }
      
      // Search in tags
      if (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchTerm))) return true;
      
      // Search in location
      if (typeof item.location === 'object') {
        if (item.location.city_en && item.location.city_en.toLowerCase().includes(searchTerm)) return true;
        if (item.location.city_fa && item.location.city_fa.includes(searchTerm)) return true;
      }
      
      return false;
    });

    console.log(`Search found ${this.filteredData.length} contemporary items for query: "${query}"`);
    return this.filteredData;
  }

  destroy() {
    console.log('Explore page destroyed');
  }
}

export default ExplorePage;
