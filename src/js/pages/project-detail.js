/**
 * Project Detail Page
 * Unified page for displaying both Heritage and Contemporary project details
 * Dynamically adjusts UI based on project type
 * 
 * Uses ImageKit for cloud-hosted images with dynamic URL generation
 */
import ImageKit from '../config/imagekit.js';

export class ProjectDetailPage {
  constructor() {
    this.isLoaded = false;
    this.currentLanguage = document.documentElement.lang || 'en';
    this.projectData = [];
    this.currentProject = null;
    this.currentProjectSlug = null;
    this.currentProjectType = null; // 'heritage' or 'contemporary'
    this.galleryImages = [];
    this.galleryCategories = []; // Categorized gallery data
    this.currentImageIndex = 0;
  }

  /**
   * Load the HTML template
   */
  async loadContent() {
    try {
      const response = await fetch('/src/pages/project-detail/project-detail.html');
      if (!response.ok) {
        throw new Error(`Failed to load project detail content: ${response.status}`);
      }
      return await response.text();
    } catch (error) {
      console.error('Error loading project detail content:', error);
      return this.getFallbackContent();
    }
  }

  /**
   * Fallback content if template fails to load
   */
  getFallbackContent() {
    return `
      <div class="project-detail-page">
        <div class="project-error">
          <i class="fas fa-exclamation-circle"></i>
          <h2>Error Loading Page</h2>
          <p>Unable to load the project page. Please try again.</p>
          <a href="#explore" class="back-to-explore">Back to Explore</a>
        </div>
      </div>
    `;
  }

  /**
   * Initialize the page with project data
   */
  async initializePage() {
    console.log('Project Detail page initializing...');
    
    // Wait for i18n to be ready
    await this.waitForI18n();
    
    // Update current language
    this.currentLanguage = document.documentElement.lang || 'en';
    
    // Detect project type and slug from URL
    const { type, slug } = this.getProjectInfoFromURL();
    this.currentProjectType = type;
    this.currentProjectSlug = slug;
    
    if (!this.currentProjectSlug) {
      this.showError();
      return;
    }
    
    // Load project data based on type
    await this.loadProjectData();
    
    // Find and display project
    this.currentProject = this.findProjectBySlug(this.currentProjectSlug);
    
    if (!this.currentProject) {
      this.showError();
      return;
    }
    
    // Configure UI for project type
    this.configureUIForProjectType();
    
    // Populate all sections
    this.populateContent();
    
    // Initialize lightbox
    this.initializeLightbox();
    
    // Set up language change listener
    document.addEventListener('languageChanged', (e) => {
      this.currentLanguage = e.detail.language;
      this.refreshContent();
    });
    
    // Update page title
    this.updatePageTitle();
    
    this.isLoaded = true;
    console.log('Project Detail page initialized for:', this.currentProjectSlug, 'Type:', this.currentProjectType);
  }

  /**
   * Wait for i18n to be initialized
   */
  async waitForI18n() {
    if (window.i18n && window.i18n.initialized) {
      return;
    }
    
    return new Promise((resolve) => {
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
   * Get project type and slug from URL
   * Supports: #heritage/slug, #contemporary/slug, or ?project=slug&type=heritage
   */
  getProjectInfoFromURL() {
    let type = 'heritage'; // Default type
    let slug = null;
    
    // Check for query parameters first
    const urlParams = new URLSearchParams(window.location.search);
    const projectParam = urlParams.get('project');
    const typeParam = urlParams.get('type');
    
    if (projectParam) {
      slug = projectParam;
      if (typeParam === 'contemporary' || typeParam === 'heritage') {
        type = typeParam;
      }
      return { type, slug };
    }
    
    // Check for hash-based routing: #heritage/slug or #contemporary/slug
    const hash = window.location.hash;
    if (hash.includes('/')) {
      const parts = hash.substring(1).split('/');
      if (parts.length >= 2) {
        // Determine type from first part
        if (parts[0] === 'contemporary') {
          type = 'contemporary';
        } else if (parts[0] === 'heritage') {
          type = 'heritage';
        }
        slug = parts[1];
      }
    }
    
    return { type, slug };
  }

  /**
   * Load project data from JSON based on type
   */
  async loadProjectData() {
    try {
      let dataUrl;
      if (this.currentProjectType === 'contemporary') {
        dataUrl = '/data/contemporary-projects.json';
      } else {
        dataUrl = '/data/heritage-projects.json';
      }
      
      const response = await fetch(dataUrl);
      if (!response.ok) {
        throw new Error(`Failed to load project data: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Handle different data structures
      if (this.currentProjectType === 'contemporary') {
        this.projectData = data.contemporary || data.projects || [];
      } else {
        this.projectData = data.heritage || data.projects || [];
      }
      
      console.log(`${this.currentProjectType} data loaded:`, this.projectData.length, 'items');
    } catch (error) {
      console.error('Error loading project data:', error);
      this.projectData = [];
    }
  }

  /**
   * Find project by slug
   */
  findProjectBySlug(slug) {
    return this.projectData.find(project => 
      project.slug === slug || 
      project.id?.toString() === slug
    );
  }

  /**
   * Configure UI elements based on project type
   * Shows/hides appropriate fields for heritage vs contemporary
   */
  configureUIForProjectType() {
    const isHeritage = this.currentProjectType === 'heritage';
    
    // Fields to always hide (not in requirements)
    const hiddenFields = ['info-architect', 'info-project-status'];
    
    // Heritage-only fields
    const heritageFields = document.querySelectorAll('.info-heritage-only');
    heritageFields.forEach(field => {
      // Always hide fields in the hiddenFields list
      if (hiddenFields.includes(field.id)) {
        field.style.display = 'none';
      } else {
        field.style.display = isHeritage ? 'flex' : 'none';
      }
    });
    
    // Contemporary-only fields
    const contemporaryFields = document.querySelectorAll('.info-contemporary-only');
    contemporaryFields.forEach(field => {
      // Always hide fields in the hiddenFields list
      if (hiddenFields.includes(field.id)) {
        field.style.display = 'none';
      } else {
        field.style.display = isHeritage ? 'none' : 'flex';
      }
    });
    
    // Update second column title for contemporary projects
    const techniquesTitle = document.getElementById('techniques-title');
    if (techniquesTitle && !isHeritage) {
      techniquesTitle.setAttribute('data-i18n', 'projectDetail.materialsUsed');
      // Get translated string if i18n is available
      if (window.i18n && window.i18n.getString) {
        techniquesTitle.textContent = window.i18n.getString('projectDetail.materialsUsed') || 'Materials & Methods';
      } else {
        techniquesTitle.textContent = 'Materials & Methods';
      }
    }
  }

  /**
   * Show error state
   */
  showError() {
    const loading = document.getElementById('project-loading');
    const error = document.getElementById('project-error');
    const content = document.getElementById('project-content');
    
    if (loading) loading.style.display = 'none';
    if (error) error.style.display = 'flex';
    if (content) content.style.display = 'none';
  }

  /**
   * Populate all content sections
   */
  populateContent() {
    const loading = document.getElementById('project-loading');
    const error = document.getElementById('project-error');
    const content = document.getElementById('project-content');
    
    if (loading) loading.style.display = 'none';
    if (error) error.style.display = 'none';
    if (content) content.style.display = 'block';
    
    this.populateHero();
    this.populateQuickInfo();
    this.populateCredits();
    this.populateDescription();
    this.populateGallery();
    this.populateFeatures();
    this.populateReferences();
    this.loadRelatedProjects();
    
    // Update i18n translations
    if (window.i18n && window.i18n.updateDom) {
      window.i18n.updateDom();
    }
  }

  /**
   * Get image URL using ImageKit or legacy path
   * @param {Object} project - Project object
   * @param {string} imageName - Image file name (e.g., 'hero.jpg')
   * @param {string} transformation - ImageKit transformation preset
   * @returns {string} Image URL
   */
  getProjectImageUrl(project, imageName, transformation = 'hero') {
    // If project has folderPath, use ImageKit
    if (project.folderPath) {
      return ImageKit.getUrl(project.folderPath, imageName, transformation);
    }
    
    // Fallback to legacy paths if they exist
    if (project.images && project.images.hero) {
      return ImageKit.convertLegacy(project.images.hero, transformation);
    }
    
    if (project.cover) {
      return ImageKit.convertLegacy(project.cover, transformation);
    }
    
    return '';
  }

  /**
   * Populate hero section
   */
  populateHero() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    
    // Hero image - use ImageKit
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
      const heroUrl = this.getProjectImageUrl(project, 'hero.jpg', 'hero');
      if (heroUrl) {
        heroImage.style.backgroundImage = `url('${heroUrl}')`;
      }
    }
    
    // Title
    const title = document.getElementById('hero-title');
    if (title) {
      title.textContent = isRTL ? 
        (project.title_fa || project.title_en) : 
        (project.title_en || project.title_fa);
    }
    
  }

  /**
   * Populate quick info section based on project type
   */
  populateQuickInfo() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    const isHeritage = this.currentProjectType === 'heritage';
    
    // Location - Common to both types
    const locationValue = document.getElementById('info-location-value');
    if (locationValue) {
      const city = this.getLocalizedValue(project.location, 'city');
      const province = this.getLocalizedValue(project.location, 'province');
      locationValue.textContent = province ? `${city}, ${province}` : city;
    }
    
    if (isHeritage) {
      // Heritage-specific fields
      this.populateHeritageInfo(project, isRTL);
    } else {
      // Contemporary-specific fields
      this.populateContemporaryInfo(project, isRTL);
    }
    
    // Type - Common to both
    const typeValue = document.getElementById('info-type-value');
    if (typeValue && project.type) {
      typeValue.textContent = isRTL ?
        (project.type.type_fa || project.type.type_en || project.type) :
        (project.type.type_en || project.type.type_fa || project.type);
    }
  }

  /**
   * Populate heritage-specific quick info fields
   */
  populateHeritageInfo(project, isRTL) {
    // Era
    const eraValue = document.getElementById('info-era-value');
    if (eraValue) {
      const period = this.getLocalizedValue(project.era, 'period');
      const century = this.getLocalizedValue(project.era, 'century');
      eraValue.textContent = century ? `${period} (${century})` : period;
    }
    
    // Note: Architect field is hidden per requirements
    
    // Preservation Status
    const statusValue = document.getElementById('info-status-value');
    if (statusValue && project.preservation) {
      const status = this.getLocalizedValue(project.preservation, 'status');
      const registration = this.getLocalizedValue(project.preservation, 'registration');
      statusValue.textContent = registration ? `${status} - ${registration}` : status;
    }
  }

  /**
   * Populate contemporary-specific quick info fields
   */
  populateContemporaryInfo(project, isRTL) {
    // Completion Year
    const completionYearValue = document.getElementById('info-completion-year-value');
    if (completionYearValue) {
      completionYearValue.textContent = project.completion_year || project.year || '-';
    }
    
    // Architect/Studio
    const architectStudioValue = document.getElementById('info-architect-studio-value');
    if (architectStudioValue) {
      let architectText = '';
      
      if (project.architect) {
        if (typeof project.architect === 'string') {
          architectText = project.architect;
        } else {
          architectText = isRTL ? 
            (project.architect.name_fa || project.architect.name_en) :
            (project.architect.name_en || project.architect.name_fa);
        }
      }
      
      if (project.studio) {
        const studioName = isRTL ?
          (project.studio.name_fa || project.studio.name_en || project.studio) :
          (project.studio.name_en || project.studio.name_fa || project.studio);
        
        architectText = architectText ? `${architectText} / ${studioName}` : studioName;
      }
      
      architectStudioValue.textContent = architectText || '-';
    }
    
    // Note: Project Status field is hidden per requirements
  }

  /**
   * Populate description section
   */
  populateDescription() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    
    const descriptionText = document.getElementById('description-text');
    if (descriptionText && project.description) {
      if (typeof project.description === 'string') {
        descriptionText.textContent = project.description;
      } else {
        descriptionText.textContent = isRTL ?
          (project.description.long_fa || project.description.long_en || project.description_fa) :
          (project.description.long_en || project.description.long_fa || project.description_en);
      }
    }
  }

  /**
   * Generate gallery images from project configuration
   * Uses standardized naming convention for automatic gallery generation
   * Returns categorized gallery data for tabbed/sectioned display
   * @param {Object} project - Project object with folderPath and gallery config
   * @returns {Array<{ title: string, images: Array }>} Array of category objects with images
   */
  generateGalleryImages(project) {
    const isRTL = this.currentLanguage === 'fa';
    
    // If project has folderPath and gallery config, generate URLs dynamically
    if (project.folderPath && project.gallery && project.gallery.counts) {
      // generateGallery now returns categorized format: [{ title, images }, ...]
      const categorizedGallery = ImageKit.generateGallery(
        project.folderPath,
        { counts: project.gallery.counts },
        'gallery'
      );
      
      // Only use generated gallery if it has images, otherwise fall through to fallback
      if (categorizedGallery.length > 0 && categorizedGallery.some(cat => cat.images.length > 0)) {
        // Transform each category's images to include captions
        return categorizedGallery.map(category => ({
          id: category.id,
          title: category.title,
          images: category.images.map(img => {
            let caption = '';
            
            // Try to get caption from project or use prefix as fallback
            if (project.gallery.captions && project.gallery.captions[img.prefix]) {
              caption = isRTL ? 
                project.gallery.captions[img.prefix].fa : 
                project.gallery.captions[img.prefix].en;
            } else {
              // Capitalize prefix as fallback caption
              caption = img.prefix.charAt(0).toUpperCase() + img.prefix.slice(1) + ' ' + img.index;
            }
            
            return {
              url: img.url,
              thumbnailUrl: img.thumbnailUrl,
              caption_en: caption,
              caption_fa: caption,
              prefix: img.prefix,
              index: img.index
            };
          })
        }));
      }
    }
    
    // Fallback: If project has legacy images array, convert them
    // Return as single "Gallery" category for consistency
    if (project.images && project.images.gallery && project.images.gallery.length > 0) {
      const legacyImages = project.images.gallery.map(image => {
        const imageUrl = typeof image === 'string' ? image : image.url;
        return {
          url: ImageKit.convertLegacy(imageUrl, 'gallery'),
          thumbnailUrl: ImageKit.convertLegacy(imageUrl, 'thumbnail'),
          caption_en: image.caption_en || '',
          caption_fa: image.caption_fa || ''
        };
      });
      
      return [{
        id: 'gallery',
        title: 'GALLERY',
        images: legacyImages
      }];
    }
    
    // Last fallback: Use hero as single gallery image
    if (project.folderPath) {
      return [{
        id: 'gallery',
        title: 'GALLERY',
        images: [{
          url: ImageKit.getUrl(project.folderPath, 'hero.jpg', 'gallery'),
          thumbnailUrl: ImageKit.getUrl(project.folderPath, 'hero.jpg', 'thumbnail'),
          caption_en: '',
          caption_fa: ''
        }]
      }];
    }
    
    return [];
  }

  /**
   * Populate gallery section with categorized tabs
   */
  populateGallery() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    
    const galleryGrid = document.getElementById('gallery-grid');
    const gallerySection = document.getElementById('project-gallery');
    
    if (!galleryGrid) return;
    
    // Generate categorized gallery data using ImageKit
    const categorizedGallery = this.generateGalleryImages(project);
    
    // Flatten all images for lightbox navigation (store globally)
    this.galleryImages = categorizedGallery.flatMap(category => category.images);
    this.galleryCategories = categorizedGallery;
    
    if (this.galleryImages.length === 0) {
      // Hide gallery section if no images
      if (gallerySection) {
        gallerySection.style.display = 'none';
      }
      return;
    }
    
    if (gallerySection) {
      gallerySection.style.display = 'block';
    }
    
    // Build gallery HTML with all category sections displayed simultaneously
    let globalImageIndex = 0;
    let galleryHTML = '';

    // Create all category sections side by side (no tabs)
    categorizedGallery.forEach((category, catIndex) => {
      galleryHTML += `
        <div class="gallery-category" data-category="${catIndex}" data-id="${category.id}">
          <h3 class="gallery-category-title">${category.title} <span class="category-count">${category.images.length}</span></h3>
          <div class="gallery-category-grid">
            ${category.images.map((image) => {
              const caption = isRTL ?
                (image.caption_fa || image.caption_en) :
                (image.caption_en || image.caption_fa);

              const thumbnailUrl = image.thumbnailUrl || image.url;
              const currentIndex = globalImageIndex++;

              return `
                <div class="gallery-item" data-index="${currentIndex}">
                  <img src="${thumbnailUrl}" alt="${caption}" loading="lazy" onerror="this.closest('.gallery-item').style.display='none'">
                  ${caption ? `<div class="gallery-caption">${caption}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    // Add tab switching functionality
    if (categorizedGallery.length > 1) {
      const tabs = galleryGrid.querySelectorAll('.gallery-tab');
      const categories = galleryGrid.querySelectorAll('.gallery-category');
      
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const categoryIndex = tab.dataset.category;
          
          // Update active tab
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          // Update active category
          categories.forEach(cat => {
            cat.classList.toggle('active', cat.dataset.category === categoryIndex);
          });
        });
      });
    }
    
    // Add tab switching functionality
    if (categorizedGallery.length > 1) {
      const tabs = galleryGrid.querySelectorAll('.gallery-tab');
      const categories = galleryGrid.querySelectorAll('.gallery-category');
      
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const categoryIndex = tab.dataset.category;
          
          // Update active tab
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          // Update active category
          categories.forEach(cat => {
            cat.classList.toggle('active', cat.dataset.category === categoryIndex);
          });
        });
      });
    }
    
    galleryGrid.innerHTML = galleryHTML;
    
    // Add click handlers for lightbox
    galleryGrid.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const index = parseInt(item.dataset.index, 10);
        this.openLightbox(index);
      });
    });
    
    // Update tab counts and hide empty categories after images load/fail
    this.updateGalleryAfterLoad(galleryGrid, categorizedGallery.length > 1);
  }
  
  /**
   * Update gallery tab counts and visibility after images load/fail
   * Hides categories that end up with no visible images
   */
  updateGalleryAfterLoad(galleryGrid, hasTabs) {
    // Wait for all images to attempt loading
    const images = galleryGrid.querySelectorAll('.gallery-item img');
    let loadedCount = 0;
    const totalImages = images.length;
    
    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount >= totalImages) {
        // All images attempted to load, now update counts
        this.refreshGalleryCounts(galleryGrid, hasTabs);
      }
    };
    
    images.forEach(img => {
      if (img.complete) {
        checkAllLoaded();
      } else {
        img.addEventListener('load', checkAllLoaded);
        img.addEventListener('error', checkAllLoaded);
      }
    });
    
    // Fallback timeout in case some images never fire events
    setTimeout(() => {
      this.refreshGalleryCounts(galleryGrid, hasTabs);
    }, 3000);
  }
  
  /**
   * Refresh gallery counts and hide empty categories/tabs
   */
  refreshGalleryCounts(galleryGrid, hasTabs) {
    if (!hasTabs) return;
    
    const tabs = galleryGrid.querySelectorAll('.gallery-tab');
    const categories = galleryGrid.querySelectorAll('.gallery-category');
    
    let firstVisibleCategory = null;
    
    categories.forEach((category, index) => {
      // Count visible items in this category
      const visibleItems = category.querySelectorAll('.gallery-item:not([style*="display: none"])');
      const count = visibleItems.length;
      
      // Update tab count
      const tab = tabs[index];
      if (tab) {
        const countSpan = tab.querySelector('.tab-count');
        if (countSpan) {
          countSpan.textContent = count;
        }
        
        // Hide tab if no visible images
        if (count === 0) {
          tab.style.display = 'none';
          category.classList.remove('active');
        } else {
          tab.style.display = '';
          if (!firstVisibleCategory) {
            firstVisibleCategory = { tab, category };
          }
        }
      }
    });
    
    // Ensure at least one category is active
    const hasActiveCategory = galleryGrid.querySelector('.gallery-category.active:not([style*="display"])');
    if (!hasActiveCategory && firstVisibleCategory) {
      firstVisibleCategory.tab.classList.add('active');
      firstVisibleCategory.category.classList.add('active');
    }
    
    // Update the flattened gallery images for lightbox (only visible ones)
    this.galleryImages = [];
    galleryGrid.querySelectorAll('.gallery-item:not([style*="display: none"]) img').forEach(img => {
      const item = img.closest('.gallery-item');
      const index = parseInt(item.dataset.index, 10);
      // Find original image data
      const originalImage = this.galleryCategories
        .flatMap(cat => cat.images)
        .find((_, i) => i === index);
      if (originalImage) {
        this.galleryImages.push(originalImage);
      }
    });
    
    // Re-index visible items for lightbox
    let newIndex = 0;
    galleryGrid.querySelectorAll('.gallery-item:not([style*="display: none"])').forEach(item => {
      item.dataset.index = newIndex++;
    });
  }

  /**
   * Populate features section
   */
  populateFeatures() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    
    const featuresSection = document.getElementById('project-features');
    const architecturalList = document.getElementById('architectural-features-list');
    const techniquesList = document.getElementById('techniques-list');
    
    if (!project.features) {
      if (featuresSection) featuresSection.style.display = 'none';
      return;
    }
    
    const architectural = isRTL ?
      (project.features.architectural_fa || project.features.architectural_en || []) :
      (project.features.architectural_en || project.features.architectural_fa || []);
    
    // For contemporary, this might be "materials" instead of "techniques"
    let techniques;
    if (this.currentProjectType === 'contemporary') {
      techniques = isRTL ?
        (project.features.materials_fa || project.features.materials_en || 
         project.features.techniques_fa || project.features.techniques_en || []) :
        (project.features.materials_en || project.features.materials_fa ||
         project.features.techniques_en || project.features.techniques_fa || []);
    } else {
      techniques = isRTL ?
        (project.features.techniques_fa || project.features.techniques_en || []) :
        (project.features.techniques_en || project.features.techniques_fa || []);
    }
    
    if (architectural.length === 0 && techniques.length === 0) {
      if (featuresSection) featuresSection.style.display = 'none';
      return;
    }
    
    if (featuresSection) featuresSection.style.display = 'block';
    
    if (architecturalList) {
      architecturalList.innerHTML = architectural.map(feature => 
        `<li>${feature}</li>`
      ).join('');
    }
    
    if (techniquesList) {
      techniquesList.innerHTML = techniques.map(technique => 
        `<li>${technique}</li>`
      ).join('');
    }
  }

  /**
   * Populate references section
   */
  populateReferences() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    
    const referencesSection = document.getElementById('project-references');
    const referencesList = document.getElementById('references-list');
    
    if (!referencesList) return;
    
    const references = project.references || [];
    
    if (references.length === 0) {
      if (referencesSection) referencesSection.style.display = 'none';
      return;
    }
    
    if (referencesSection) referencesSection.style.display = 'block';
    
    referencesList.innerHTML = references.map(ref => {
      const title = isRTL ? (ref.title_fa || ref.title_en) : (ref.title_en || ref.title_fa);
      const author = isRTL ? (ref.author_fa || ref.author_en) : (ref.author_en || ref.author_fa);
      const year = ref.year || '';
      
      return `
        <li>
          <span class="reference-title">${title}</span>
          ${author ? ` — <span class="reference-author">${author}</span>` : ''}
          ${year ? ` <span class="reference-year">(${year})</span>` : ''}
        </li>
      `;
    }).join('');
  }

  /**
   * Load related projects
   */
  loadRelatedProjects() {
    const project = this.currentProject;
    const isRTL = this.currentLanguage === 'fa';
    
    const relatedSection = document.getElementById('project-related');
    const relatedGrid = document.getElementById('related-grid');
    
    if (!relatedGrid) return;
    
    const relatedSlugs = project.related_projects || [];
    
    if (relatedSlugs.length === 0) {
      if (relatedSection) relatedSection.style.display = 'none';
      return;
    }
    
    // Find related projects
    const relatedProjects = relatedSlugs
      .map(slug => this.findProjectBySlug(slug))
      .filter(p => p !== undefined);
    
    if (relatedProjects.length === 0) {
      if (relatedSection) relatedSection.style.display = 'none';
      return;
    }
    
    if (relatedSection) relatedSection.style.display = 'block';
    
    relatedGrid.innerHTML = relatedProjects.map(related => {
      const title = isRTL ? 
        (related.title_fa || related.title_en) : 
        (related.title_en || related.title_fa);
      
      // Get cover image using ImageKit
      let coverUrl = '';
      if (related.folderPath) {
        coverUrl = ImageKit.getCover(related.folderPath, 'card');
      } else if (related.cover) {
        coverUrl = ImageKit.convertLegacy(related.cover, 'card');
      } else if (related.images && related.images.hero) {
        coverUrl = ImageKit.convertLegacy(related.images.hero, 'card');
      }
      
      return `
        <div class="related-card" data-slug="${related.slug || related.id}">
          <div class="related-card-image" style="background-image: url('${coverUrl}')"></div>
          <div class="related-card-content">
            <h3 class="related-card-title">${title}</h3>
          </div>
        </div>
      `;
    }).join('');
    
    // Add click handlers
    relatedGrid.querySelectorAll('.related-card').forEach(card => {
      card.addEventListener('click', () => {
        const slug = card.dataset.slug;
        window.location.hash = `#${this.currentProjectType}/${slug}`;
        // Reload page content for new project
        this.currentProjectSlug = slug;
        this.currentProject = this.findProjectBySlug(slug);
        if (this.currentProject) {
          this.populateContent();
          this.updatePageTitle();
          // Scroll to top
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  /**
   * Initialize lightbox functionality
   */
  initializeLightbox() {
    const lightbox = document.getElementById('project-lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    
    if (!lightbox) return;
    
    // Close button
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeLightbox());
    }
    
    // Navigation buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.navigateLightbox(-1));
    }
    
    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.navigateLightbox(1));
    }
    
    // Close on background click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        this.closeLightbox();
      }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      
      if (e.key === 'Escape') {
        this.closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        this.navigateLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        this.navigateLightbox(1);
      }
    });
  }

  /**
   * Open lightbox at specified index
   */
  openLightbox(index) {
    const lightbox = document.getElementById('project-lightbox');
    if (!lightbox || this.galleryImages.length === 0) return;
    
    this.currentImageIndex = index;
    this.updateLightboxImage();
    
    lightbox.classList.add('active');
    document.body.classList.add('lightbox-open');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close lightbox
   */
  closeLightbox() {
    const lightbox = document.getElementById('project-lightbox');
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    document.body.classList.remove('lightbox-open');
    document.body.style.overflow = '';
  }

  /**
   * Navigate lightbox
   */
  navigateLightbox(direction) {
    if (this.galleryImages.length === 0) return;
    
    this.currentImageIndex += direction;
    
    // Wrap around
    if (this.currentImageIndex < 0) {
      this.currentImageIndex = this.galleryImages.length - 1;
    } else if (this.currentImageIndex >= this.galleryImages.length) {
      this.currentImageIndex = 0;
    }
    
    this.updateLightboxImage();
  }

  /**
   * Update lightbox image
   */
  updateLightboxImage() {
    const isRTL = this.currentLanguage === 'fa';
    const image = this.galleryImages[this.currentImageIndex];
    
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCurrent = document.getElementById('lightbox-current');
    const lightboxTotal = document.getElementById('lightbox-total');
    
    if (lightboxImage) {
      // Use full gallery URL for lightbox (not thumbnail)
      lightboxImage.src = image.url;
    }
    
    if (lightboxCaption) {
      const caption = isRTL ? 
        (image.caption_fa || image.caption_en) : 
        (image.caption_en || image.caption_fa);
      lightboxCaption.textContent = caption || '';
    }
    
    if (lightboxCurrent) {
      lightboxCurrent.textContent = this.currentImageIndex + 1;
    }
    
    if (lightboxTotal) {
      lightboxTotal.textContent = this.galleryImages.length;
    }
  }

  /**
   * Get localized value from an object
   */
  getLocalizedValue(obj, baseKey) {
    if (!obj) return '';
    
    const isRTL = this.currentLanguage === 'fa';
    const faKey = `${baseKey}_fa`;
    const enKey = `${baseKey}_en`;
    
    if (isRTL) {
      return obj[faKey] || obj[enKey] || obj[baseKey] || '';
    }
    return obj[enKey] || obj[faKey] || obj[baseKey] || '';
  }

  /**
   * Slugify a name for use in network links
   */
  slugify(text) {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[\s_]+/g, '-')
      .replace(/[^\w\u0600-\u06FF-]+/g, '')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Wrap a name (or comma-separated names in a string) in network link anchors
   */
  wrapWithNetworkLinks(value) {
    if (!value) return '';

    if (Array.isArray(value)) {
      return value
        .map(name => `<a href="#network/${this.slugify(name)}" class="network-link">${name}</a>`)
        .join(', ');
    }

    const names = value.split(',').map(n => n.trim()).filter(Boolean);
    if (names.length > 1) {
      return names
        .map(name => `<a href="#network/${this.slugify(name)}" class="network-link">${name}</a>`)
        .join(', ');
    }

    return `<a href="#network/${this.slugify(value)}" class="network-link">${value}</a>`;
  }

  /**
   * Populate the credits & details section
   */
  populateCredits() {
    const project = this.currentProject;
    const creditsList = document.getElementById('credits-list');
    const creditsSection = document.getElementById('project-credits');

    if (!creditsList) return;

    const items = [];

    const architectName = this.getLocalizedValue(project.architect, 'name');
    if (architectName) {
      items.push({
        icon: 'fa-drafting-compass',
        label: 'Architect',
        value: this.wrapWithNetworkLinks(architectName)
      });
    }

    const studioName = this.getLocalizedValue(project.studio, 'name');
    if (studioName) {
      items.push({
        icon: 'fa-building',
        label: 'Studio',
        value: this.wrapWithNetworkLinks(studioName)
      });
    }

    if (project.completion_year) {
      items.push({
        icon: 'fa-calendar-check',
        label: 'Completion Year',
        value: project.completion_year
      });
    }

    if (project.dimensions?.area_sqm) {
      items.push({
        icon: 'fa-vector-square',
        label: 'Area',
        value: `${project.dimensions.area_sqm.toLocaleString()} m&sup2;`
      });
    }

    if (project.dimensions?.height_m) {
      items.push({
        icon: 'fa-ruler-vertical',
        label: 'Height',
        value: `${project.dimensions.height_m} m`
      });
    }

    const teamRoles = [
      { key: 'design_team',              icon: 'fa-users',       label: 'Design Team' },
      { key: 'structural_design',        icon: 'fa-hard-hat',    label: 'Structural Design' },
      { key: 'electrical_engineering',    icon: 'fa-bolt',        label: 'Electrical Engineering' },
      { key: 'mechanical_engineering',    icon: 'fa-fan',         label: 'Mechanical Engineering' },
      { key: 'construction_management',   icon: 'fa-tools',       label: 'Construction Management' },
      { key: 'landscape',                icon: 'fa-tree',        label: 'Landscape' },
      { key: 'interior_design',          icon: 'fa-couch',       label: 'Interior Design' },
      { key: 'lighting_consultant',      icon: 'fa-lightbulb',   label: 'Lighting Consultant' },
      { key: 'supervisor',               icon: 'fa-eye',         label: 'Supervisor' },
      { key: 'civil_engineer',           icon: 'fa-hard-hat',    label: 'Civil Engineer' },
    ];

    if (project.team) {
      for (const role of teamRoles) {
        const val = project.team[role.key];
        if (!val || (Array.isArray(val) && val.length === 0)) continue;
        items.push({
          icon: role.icon,
          label: role.label,
          value: this.wrapWithNetworkLinks(val)
        });
      }
    }

    if (project.photographers?.length) {
      items.push({
        icon: 'fa-camera',
        label: 'Photographers',
        value: this.wrapWithNetworkLinks(project.photographers)
      });
    }

    if (project.manufacturers?.length) {
      items.push({
        icon: 'fa-industry',
        label: 'Manufacturers',
        value: project.manufacturers.join(', ')
      });
    }

    if (project.client) {
      const clientName = project.client.owner || project.client.client;
      if (clientName) {
        items.push({
          icon: 'fa-user',
          label: 'Client',
          value: clientName
        });
      }
    }

    if (items.length === 0) {
      if (creditsSection) creditsSection.style.display = 'none';
      return;
    }

    if (creditsSection) creditsSection.style.display = 'block';

    creditsList.innerHTML = items.map(item => `
      <li>
        <i class="fas ${item.icon}"></i>
        <span class="credit-label">${item.label}</span>
        <span class="credit-value">${item.value}</span>
      </li>
    `).join('');
  }

  /**
   * Update page title
   */
  updatePageTitle() {
    if (!this.currentProject) return;
    
    const isRTL = this.currentLanguage === 'fa';
    const title = isRTL ?
      (this.currentProject.title_fa || this.currentProject.title_en) :
      (this.currentProject.title_en || this.currentProject.title_fa);
    
    if (window.i18n && window.i18n.getString) {
      const appName = window.i18n.getString('global.appName');
      document.title = `${appName} | ${title}`;
    } else {
      document.title = `AZ Architecture | ${title}`;
    }
  }

  /**
   * Refresh content on language change
   */
  refreshContent() {
    if (this.currentProject) {
      this.configureUIForProjectType();
      this.populateContent();
      this.updatePageTitle();
    }
  }

  /**
   * Cleanup on page destroy
   */
  destroy() {
    console.log('Project Detail page destroyed');
    this.closeLightbox();
  }
}

// Also export as HeritageProjectPage for backward compatibility
export { ProjectDetailPage as HeritageProjectPage };

export default ProjectDetailPage;
              