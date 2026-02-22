/**
 * ImageKit Configuration and Utilities
 * Centralized image management for AZ Architecture platform
 * 
 * All project images are hosted on ImageKit with standardized naming:
 * - hero.jpg: Main project hero image
 * - exterior-01.jpg, exterior-02.jpg, etc.: Exterior views
 * - interior-01.jpg, interior-02.jpg, etc.: Interior views
 * - plan-01.jpg, plan-02.jpg, etc.: Architectural plans
 * - diagram-01.jpg, diagram-02.jpg, etc.: Diagrams and drawings
 * - detail-01.jpg, detail-02.jpg, etc.: Detail shots
 * - section-01.jpg, section-02.jpg, etc.: Section drawings
 * - elevation-01.jpg, elevation-02.jpg, etc.: Elevation drawings
 * - model-01.jpg, model-02.jpg, etc.: 3D models/renders
 * - construction-01.jpg, construction-02.jpg, etc.: Construction photos
 */

// ImageKit Base URL
export const IMAGEKIT_BASE_URL = 'https://ik.imagekit.io/azarch';

/**
 * ImageKit transformation presets for different use cases
 * These optimize images for various display contexts
 */
export const TRANSFORMATIONS = {
  // Hero images - large, high quality
  hero: {
    width: 1920,
    quality: 85,
    format: 'auto'
  },
  // Gallery thumbnails - medium size for grids
  thumbnail: {
    width: 600,
    quality: 80,
    format: 'auto'
  },
  // Gallery full view - large for lightbox
  gallery: {
    width: 1400,
    quality: 85,
    format: 'auto'
  },
  // Card images - optimized for project cards
  card: {
    width: 800,
    quality: 80,
    format: 'auto'
  },
  // Preview images - small, quick loading
  preview: {
    width: 400,
    quality: 75,
    format: 'auto'
  },
  // Responsive breakpoints
  responsive: {
    sm: { width: 480, quality: 75 },
    md: { width: 768, quality: 80 },
    lg: { width: 1024, quality: 85 },
    xl: { width: 1440, quality: 85 },
    xxl: { width: 1920, quality: 90 }
  }
};

/**
 * Standard image prefixes for automatic gallery generation
 */
export const IMAGE_PREFIXES = [
  'exterior',
  'interior',
  'plan',
  'diagram',
  'detail',
  'section',
  'elevation',
  'model',
  'construction',
  'context',
  'sketch',
  'render'
];

/**
 * Build ImageKit transformation string
 * @param {Object} options - Transformation options
 * @param {number} options.width - Image width
 * @param {number} options.height - Image height (optional)
 * @param {number} options.quality - Quality 1-100
 * @param {string} options.format - Output format (auto, webp, jpg, png)
 * @param {string} options.focus - Focus point (auto, face, center)
 * @param {string} options.crop - Crop mode (at_max, at_least, maintain_ratio, force, pad_resize)
 * @returns {string} Transformation string
 */
export function buildTransformationString(options = {}) {
  const params = [];
  
  if (options.width) {
    params.push(`w-${options.width}`);
  }
  
  if (options.height) {
    params.push(`h-${options.height}`);
  }
  
  if (options.quality) {
    params.push(`q-${options.quality}`);
  }
  
  if (options.format && options.format !== 'auto') {
    params.push(`f-${options.format}`);
  } else if (options.format === 'auto') {
    params.push('f-auto');
  }
  
  if (options.focus) {
    params.push(`fo-${options.focus}`);
  }
  
  if (options.crop) {
    params.push(`c-${options.crop}`);
  }
  
  // Progressive loading for JPEGs
  if (!options.format || options.format === 'jpg' || options.format === 'auto') {
    params.push('pr-true');
  }
  
  return params.length > 0 ? `tr:${params.join(',')}` : '';
}

/**
 * Build complete ImageKit URL for a project image
 * @param {string} folderPath - Project folder path (e.g., "projects/contemporary/nextoffice/an-do")
 * @param {string} fileName - Image file name (e.g., "hero.jpg", "exterior-01.jpg")
 * @param {Object|string} transformation - Transformation preset name or custom options
 * @returns {string} Complete ImageKit URL
 */
export function getImageUrl(folderPath, fileName, transformation = null) {
  // Ensure folderPath doesn't start with /
  const cleanPath = folderPath.replace(/^\/+/, '');
  
  // Build transformation string
  let transformStr = '';
  if (transformation) {
    if (typeof transformation === 'string' && TRANSFORMATIONS[transformation]) {
      transformStr = buildTransformationString(TRANSFORMATIONS[transformation]);
    } else if (typeof transformation === 'object') {
      transformStr = buildTransformationString(transformation);
    }
  }
  
  // Construct URL with or without transformation
  if (transformStr) {
    return `${IMAGEKIT_BASE_URL}/${transformStr}/${cleanPath}/${fileName}`;
  }
  
  return `${IMAGEKIT_BASE_URL}/${cleanPath}/${fileName}`;
}

/**
 * Get hero image URL for a project
 * @param {string} folderPath - Project folder path
 * @param {string} transformation - Transformation preset (default: 'hero')
 * @returns {string} Hero image URL
 */
export function getHeroUrl(folderPath, transformation = 'hero') {
  return getImageUrl(folderPath, 'hero.jpg', transformation);
}

/**
 * Get cover/thumbnail image URL for a project
 * @param {string} folderPath - Project folder path
 * @param {string} transformation - Transformation preset (default: 'card')
 * @returns {string} Cover image URL
 */
export function getCoverUrl(folderPath, transformation = 'card') {
  // Try hero.jpg as the cover image
  return getImageUrl(folderPath, 'hero.jpg', transformation);
}

/**
 * Gallery category definitions for organized display
 * Each category groups related image prefixes together
 */
export const GALLERY_CATEGORIES = [
  {
    id: 'visuals',
    title: 'VISUALS',
    prefixes: ['exterior', 'interior', 'model']
  },
  {
    id: 'process',
    title: 'PROCESS',
    prefixes: ['construction', 'concept', 'sketch', 'diagram']
  },
  {
    id: 'technical',
    title: 'TECHNICAL',
    prefixes: ['plan', 'section', 'elevation', 'detail']
  }
];

/**
 * Generate gallery image URLs organized by categories
 * @param {string} folderPath - Project folder path
 * @param {Object} galleryConfig - Configuration for gallery generation
 * @param {Object.<string, number>} galleryConfig.counts - Number of images per prefix
 * @param {string} transformation - Transformation preset (default: 'gallery')
 * @returns {Array<{ id: string, title: string, images: Array<{ url: string, thumbnailUrl: string, prefix: string, index: number }> }>} 
 *          Array of category objects, each containing id, title and images. Empty categories are excluded.
 * 
 * @example
 * generateGalleryUrls('projects/contemporary/nextoffice/an-do', {
 *   counts: { exterior: 5, interior: 3, plan: 2, sketch: 1 }
 * })
 * // Returns:
 * // [
 * //   { id: 'process', title: 'PROCESS', images: [{ url, thumbnailUrl, prefix: 'sketch', index: 1 }] },
 * //   { id: 'technical', title: 'TECHNICAL', images: [{ url, thumbnailUrl, prefix: 'plan', index: 1 }, ...] },
 * //   { id: 'visuals', title: 'VISUALS', images: [{ url, thumbnailUrl, prefix: 'exterior', index: 1 }, ...] }
 * // ]
 */
export function generateGalleryUrls(folderPath, galleryConfig, transformation = 'gallery') {
  const counts = galleryConfig.counts || {};
  const categorizedGallery = [];

  for (const category of GALLERY_CATEGORIES) {
    const categoryImages = [];

    // Iterate through each prefix in this category
    for (const prefix of category.prefixes) {
      const prefixCount = counts[prefix] || 0;

      // Generate URLs for each image with this prefix
      for (let i = 1; i <= prefixCount; i++) {
        const paddedIndex = String(i).padStart(2, '0');
        const fileName = `${prefix}-${paddedIndex}.jpg`;

        categoryImages.push({
          url: getImageUrl(folderPath, fileName, transformation),
          thumbnailUrl: getImageUrl(folderPath, fileName, 'thumbnail'),
          prefix: prefix,
          index: i
        });
      }
    }

    // Only include category if it has at least one image
    if (categoryImages.length > 0) {
      categorizedGallery.push({
        id: category.id,
        title: category.title,
        images: categoryImages
      });
    }
  }

  return categorizedGallery;
}

/**
 * Generate flat gallery image URLs (legacy format, uncategorized)
 * @param {string} folderPath - Project folder path
 * @param {Object} galleryConfig - Configuration for gallery generation
 * @param {Object.<string, number>} galleryConfig.counts - Number of images per prefix
 * @param {string} transformation - Transformation preset (default: 'gallery')
 * @returns {Array<Object>} Flat array of gallery image objects with url and prefix
 */
export function generateFlatGalleryUrls(folderPath, galleryConfig, transformation = 'gallery') {
  const images = [];
  const counts = galleryConfig.counts || {};
  
  for (const [prefix, count] of Object.entries(counts)) {
    for (let i = 1; i <= count; i++) {
      const paddedIndex = String(i).padStart(2, '0');
      const fileName = `${prefix}-${paddedIndex}.jpg`;
      
      images.push({
        url: getImageUrl(folderPath, fileName, transformation),
        thumbnailUrl: getImageUrl(folderPath, fileName, 'thumbnail'),
        prefix: prefix,
        index: i,
        fileName: fileName
      });
    }
  }
  
  return images;
}

/**
 * Build responsive srcset for an image
 * @param {string} folderPath - Project folder path
 * @param {string} fileName - Image file name
 * @returns {string} srcset attribute value
 */
export function buildSrcSet(folderPath, fileName) {
  const breakpoints = TRANSFORMATIONS.responsive;
  const srcsetParts = [];
  
  for (const [size, options] of Object.entries(breakpoints)) {
    const url = getImageUrl(folderPath, fileName, options);
    srcsetParts.push(`${url} ${options.width}w`);
  }
  
  return srcsetParts.join(', ');
}

/**
 * Get sizes attribute for responsive images
 * @returns {string} sizes attribute value
 */
export function getDefaultSizes() {
  return '(max-width: 480px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 60vw, 50vw';
}

/**
 * Convert legacy local path to ImageKit URL
 * @param {string} localPath - Legacy local path (e.g., "assets/images/projects/heritage/jame-yazd/cover.jpg")
 * @param {string} transformation - Transformation preset
 * @returns {string} ImageKit URL
 */
export function convertLegacyPath(localPath, transformation = 'card') {
  if (!localPath) return '';
  
  // If already an ImageKit URL, return as-is
  if (localPath.startsWith(IMAGEKIT_BASE_URL) || localPath.startsWith('https://ik.imagekit.io')) {
    return localPath;
  }
  
  // Extract the relative path after assets/images/
  const match = localPath.match(/assets\/images\/(.+)/);
  if (match) {
    const relativePath = match[1];
    // Get directory and filename
    const lastSlash = relativePath.lastIndexOf('/');
    const folderPath = relativePath.substring(0, lastSlash);
    const fileName = relativePath.substring(lastSlash + 1);
    
    return getImageUrl(folderPath, fileName, transformation);
  }
  
  // If no match, return original
  return localPath;
}

/**
 * ImageKit utility object for easy access
 */
export const ImageKit = {
  baseUrl: IMAGEKIT_BASE_URL,
  transformations: TRANSFORMATIONS,
  prefixes: IMAGE_PREFIXES,
  categories: GALLERY_CATEGORIES,
  
  // URL builders
  getUrl: getImageUrl,
  getHero: getHeroUrl,
  getCover: getCoverUrl,
  generateGallery: generateGalleryUrls,
  generateFlatGallery: generateFlatGalleryUrls,
  
  // Responsive helpers
  srcset: buildSrcSet,
  sizes: getDefaultSizes,
  
  // Legacy support
  convertLegacy: convertLegacyPath,
  
  // Transformation builders
  buildTransform: buildTransformationString
};

export default ImageKit;

