import i18n from './i18n.js';

document.addEventListener('DOMContentLoaded', () => {
    // Wait for i18n to be ready, then initialize theme
    waitForI18n().then(() => {
        initThemeWatcher();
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
 * Initialize theme watcher - looks for theme toggle button
 */
function initThemeWatcher() {
    // Check if button already exists
    const initialThemeToggle = document.getElementById('themeToggle');
    if (initialThemeToggle) {
        initializeTheme(initialThemeToggle);
        return;
    }
    
    // Use MutationObserver to detect when the header is added to the DOM
    const observer = new MutationObserver((mutationsList, observer) => {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            initializeTheme(themeToggle);
            observer.disconnect();
        }
    });

    // Start observing the body for child list changes (header insertion)
    observer.observe(document.body, { childList: true, subtree: true });
}

function initializeTheme(themeToggle) {
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    // Create theme toggle text element
    const themeText = document.createElement('span');
    themeText.className = 'theme-toggle-text';
    themeText.textContent = i18n.getString('controls.themeToggle');
    themeText.setAttribute('data-i18n', 'controls.themeToggle');
    themeToggle.parentElement.appendChild(themeText);

    // Ensure the theme toggle has the dot elements
    if (!themeToggle.querySelector('.light-dot')) {
        const lightDot = document.createElement('span');
        lightDot.className = 'theme-dot light-dot';
        themeToggle.appendChild(lightDot);
    }
    
    if (!themeToggle.querySelector('.dark-dot')) {
        const darkDot = document.createElement('span');
        darkDot.className = 'theme-dot dark-dot';
        themeToggle.appendChild(darkDot);
    }

    // Apply the initial theme
    if (currentTheme) {
        applyTheme(currentTheme);
    } else {
        applyTheme('light');
    }

    // Add event listener for the toggle button
    themeToggle.addEventListener('click', () => {
        const newTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    // Initialize mobile theme toggle
    initializeMobileThemeToggle();
}

// Function to apply the theme (make it accessible globally)
function applyTheme(theme) {
    const body = document.body;
    if (theme === 'dark') {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    }
}

// Function to initialize mobile theme toggle (can be called independently)
function initializeMobileThemeToggle() {
    const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
    if (mobileThemeToggle && !mobileThemeToggle.dataset.initialized) {
        mobileThemeToggle.dataset.initialized = 'true';
        mobileThemeToggle.addEventListener('click', () => {
            const body = document.body;
            const newTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
            applyTheme(newTheme);
        });
        console.log('Mobile theme toggle initialized');
    }
}

// Export the mobile theme toggle initializer for use in menu.js
window.initializeMobileThemeToggle = initializeMobileThemeToggle;
