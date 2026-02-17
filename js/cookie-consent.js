// ==========================================
// COOKIE CONSENT MANAGEMENT SYSTEM
// DSI Digital - AEPD Compliant
// ==========================================

// State variable for analytics preference
let analyticsEnabled = false;

// Check if user has already made a cookie choice
function checkCookieConsent() {
    const consent = localStorage.getItem('cookie_consent');
    const consentDate = localStorage.getItem('cookie_consent_date');
    
    // If no consent or consent is older than 12 months, show banner
    if (!consent || !consentDate) {
        showCookieBanner();
        return;
    }

    const consentTimestamp = new Date(consentDate).getTime();
    const currentTimestamp = new Date().getTime();
    const monthsInMillis = 12 * 30 * 24 * 60 * 60 * 1000; // 12 months

    if (currentTimestamp - consentTimestamp > monthsInMillis) {
        // Consent expired, show banner again
        localStorage.removeItem('cookie_consent');
        localStorage.removeItem('cookie_consent_date');
        localStorage.removeItem('analytics_cookies');
        showCookieBanner();
    } else {
        // Valid consent exists, apply preferences
        applyPreferences();
    }
}

function showCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.classList.remove('hidden');
        // Reinitialize icons for the banner
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
    }
}

function hideCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.style.animation = 'slide-down 0.5s ease-out forwards';
        setTimeout(() => {
            banner.classList.add('hidden');
            banner.style.animation = '';
        }, 500);
    }
}

function acceptAllCookies() {
    // Save consent
    localStorage.setItem('cookie_consent', 'accepted');
    localStorage.setItem('cookie_consent_date', new Date().toISOString());
    localStorage.setItem('analytics_cookies', 'true');
    
    // Apply preferences
    analyticsEnabled = true;
    applyPreferences();
    
    // Hide banner and modal
    hideCookieBanner();
    closeCookieModal();
}

function rejectAllCookies() {
    // Save rejection (only technical cookies)
    localStorage.setItem('cookie_consent', 'rejected');
    localStorage.setItem('cookie_consent_date', new Date().toISOString());
    localStorage.setItem('analytics_cookies', 'false');
    
    // Apply preferences
    analyticsEnabled = false;
    applyPreferences();
    
    // Hide banner
    hideCookieBanner();
}

function savePreferences() {
    // Save current preferences
    localStorage.setItem('cookie_consent', 'customized');
    localStorage.setItem('cookie_consent_date', new Date().toISOString());
    localStorage.setItem('analytics_cookies', analyticsEnabled ? 'true' : 'false');
    
    // Apply preferences
    applyPreferences();
    
    // Hide banner and modal
    hideCookieBanner();
    closeCookieModal();
}

function applyPreferences() {
    const analyticsConsent = localStorage.getItem('analytics_cookies');
    analyticsEnabled = analyticsConsent === 'true';
    
    // Here you would initialize your analytics scripts if enabled
    if (analyticsEnabled) {
        // Example: Initialize Google Analytics, etc.
        console.log('✓ Analytics cookies enabled');
        // gtag('consent', 'update', { 'analytics_storage': 'granted' });
    } else {
        console.log('✗ Analytics cookies disabled');
        // gtag('consent', 'update', { 'analytics_storage': 'denied' });
    }
}

function openCookieModal() {
    const modal = document.getElementById('cookie-modal');
    if (modal) {
        modal.classList.remove('hidden');
        
        // Set toggle state based on current preference
        const analyticsConsent = localStorage.getItem('analytics_cookies');
        analyticsEnabled = analyticsConsent === 'true';
        updateAnalyticsToggle();
        
        // Reinitialize icons
        setTimeout(() => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 100);
    }
}

function closeCookieModal() {
    const modal = document.getElementById('cookie-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function toggleAnalytics() {
    analyticsEnabled = !analyticsEnabled;
    updateAnalyticsToggle();
}

function updateAnalyticsToggle() {
    const toggle = document.getElementById('analytics-toggle');
    const circle = document.getElementById('analytics-toggle-circle');
    
    if (!toggle || !circle) return;
    
    if (analyticsEnabled) {
        toggle.classList.remove('bg-slate-600', 'hover:bg-slate-500');
        toggle.classList.add('bg-electric-blue', 'hover:bg-blue-700');
        circle.classList.remove('left-1');
        circle.classList.add('left-7');
    } else {
        toggle.classList.remove('bg-electric-blue', 'hover:bg-blue-700');
        toggle.classList.add('bg-slate-600', 'hover:bg-slate-500');
        circle.classList.remove('left-7');
        circle.classList.add('left-1');
    }
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('cookie-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeCookieModal();
            }
        });
    }
    
    // Add slide-down animation for hiding banner
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slide-down {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(100%);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize cookie consent on page load
    checkCookieConsent();
});
