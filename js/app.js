/**
 * SHORESQUAD - Main JavaScript Application
 * Features: Geolocation, Weather API, Interactivity, Dark Mode, Performance Optimization
 */

// ============================================
// 1. STATE & CONFIGURATION
// ============================================

const config = {
    MOCK_EVENTS: [
        {
            id: 1,
            name: 'Santa Monica Beach Cleanup',
            location: 'Santa Monica, CA',
            date: '2025-12-15',
            time: '09:00 AM',
            crew: 'Coastal Warriors',
            members: 34,
            icon: '🏖️'
        },
        {
            id: 2,
            name: 'Venice Beach Spring Clean',
            location: 'Venice, CA',
            date: '2025-12-16',
            time: '10:00 AM',
            crew: 'Ocean Heroes',
            members: 28,
            icon: '🌊'
        },
        {
            id: 3,
            name: 'Malibu Shore Revival',
            location: 'Malibu, CA',
            date: '2025-12-17',
            time: '08:00 AM',
            crew: 'Reef Guardians',
            members: 42,
            icon: '🐚'
        },
        {
            id: 4,
            name: 'Long Beach Harbor Cleanup',
            location: 'Long Beach, CA',
            date: '2025-12-18',
            time: '11:00 AM',
            crew: 'Port Protectors',
            members: 19,
            icon: '⛵'
        }
    ],
    WEATHER_API: 'https://api.open-meteo.com/v1/forecast',
    FEATURES: {
        GEOLOCATION: true,
        DARK_MODE: true,
        LAZY_LOADING: true,
        PERFORMANCE_MONITORING: true
    }
};

const appState = {
    theme: localStorage.getItem('shorequad-theme') || 'light',
    userLocation: null,
    events: config.MOCK_EVENTS,
    searchQuery: '',
    isLoading: false
};

// ============================================
// 2. INITIALIZATION & DOM READY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🌊 ShoreSquad app initializing...');
    
    initializeTheme();
    initializeNavigation();
    initializeSearch();
    initializeEventListeners();
    loadInitialContent();
    
    if (config.FEATURES.PERFORMANCE_MONITORING) {
        monitorPerformance();
    }
    
    console.log('✅ ShoreSquad ready!');
});

// ============================================
// 3. THEME MANAGEMENT
// ============================================

function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    
    // Apply saved theme
    if (appState.theme === 'dark') {
        document.documentElement.classList.add('dark-mode');
        themeToggle.setAttribute('aria-label', 'Toggle light mode');
    }
    
    // Theme toggle handler
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const isDarkMode = document.documentElement.classList.toggle('dark-mode');
    appState.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('shorequad-theme', appState.theme);
    
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.setAttribute('aria-label', 
        isDarkMode ? 'Toggle light mode' : 'Toggle dark mode'
    );
    
    logAnalytic('theme_change', { theme: appState.theme });
}

// ============================================
// 4. NAVIGATION
// ============================================

function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });
    
    // Close menu when link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// 5. SEARCH & DISCOVERY
// ============================================

function initializeSearch() {
    const locationInput = document.getElementById('locationInput');
    const searchBtn = document.getElementById('searchBtn');
    const geolocateBtn = document.getElementById('geolocateBtn');
    
    searchBtn.addEventListener('click', handleSearch);
    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    geolocateBtn.addEventListener('click', handleGeolocation);
}

function handleSearch() {
    const query = document.getElementById('locationInput').value.trim();
    if (query.length > 0) {
        appState.searchQuery = query;
        filterAndDisplayEvents(query);
        logAnalytic('search', { query });
    }
}

function handleGeolocation() {
    if (!config.FEATURES.GEOLOCATION || !navigator.geolocation) {
        showNotification('Geolocation not supported', 'error');
        return;
    }
    
    const geoBtn = document.getElementById('geolocateBtn');
    geoBtn.disabled = true;
    geoBtn.textContent = '📍 Locating...';
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            appState.userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            
            fetchWeatherData(appState.userLocation);
            loadWeather(appState.userLocation);
            
            showNotification('Location found! Loading nearby cleanups...', 'success');
            geoBtn.disabled = false;
            geoBtn.innerHTML = '<span aria-hidden="true">📍</span>';
            
            logAnalytic('geolocation', { success: true });
        },
        (error) => {
            console.error('Geolocation error:', error);
            showNotification('Unable to get your location. Please try manually.', 'error');
            geoBtn.disabled = false;
            geoBtn.innerHTML = '<span aria-hidden="true">📍</span>';
            
            logAnalytic('geolocation', { success: false, error: error.code });
        }
    );
}

function filterAndDisplayEvents(query) {
    const filtered = appState.events.filter(event => 
        event.name.toLowerCase().includes(query.toLowerCase()) ||
        event.location.toLowerCase().includes(query.toLowerCase())
    );
    
    displayEvents(filtered.length > 0 ? filtered : appState.events);
}

// ============================================
// 6. EVENT RENDERING
// ============================================

function displayEvents(events) {
    const eventsList = document.getElementById('eventsList');
    
    if (events.length === 0) {
        eventsList.innerHTML = '<p class="loading-state">No cleanups found. Try a different search!</p>';
        return;
    }
    
    eventsList.innerHTML = events.map(event => `
        <article class="event-card" data-event-id="${event.id}">
            <div class="event-card-image" aria-label="Event location icon">
                ${event.icon}
            </div>
            <div class="event-card-content">
                <h3 class="event-card-title">${escapeHtml(event.name)}</h3>
                <div class="event-card-meta">
                    <span>📍 ${escapeHtml(event.location)}</span>
                    <span>📅 ${formatDate(event.date)} at ${event.time}</span>
                </div>
                <div class="event-card-crew">
                    <span class="crew-badge">👥 ${event.crew}</span>
                    <span class="crew-badge">${event.members} members</span>
                </div>
                <button class="btn btn-primary btn-join" 
                    data-event-name="${escapeHtml(event.name)}"
                    aria-label="Join ${escapeHtml(event.name)} cleanup event">
                    Join the Crew
                </button>
            </div>
        </article>
    `).join('');
    
    // Add event listeners to join buttons
    document.querySelectorAll('.btn-join').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventName = e.target.getAttribute('data-event-name');
            handleJoinEvent(eventName);
        });
    });
}

function displayInitialEvents() {
    displayEvents(appState.events);
}

// ============================================
// 7. WEATHER DATA
// ============================================

async function fetchWeatherData(location) {
    try {
        appState.isLoading = true;
        
        const params = new URLSearchParams({
            latitude: location.lat,
            longitude: location.lng,
            current: 'temperature_2m,weather_code,wind_speed_10m',
            timezone: 'auto'
        });
        
        const response = await fetch(`${config.WEATHER_API}?${params}`);
        
        if (!response.ok) {
            throw new Error('Weather API failed');
        }
        
        const data = await response.json();
        return data.current;
    } catch (error) {
        console.error('Weather fetch error:', error);
        return null;
    } finally {
        appState.isLoading = false;
    }
}

function loadWeather(location) {
    const weatherCard = document.getElementById('weatherCard');
    
    // Simulate weather data (in production, use real API)
    const mockWeather = {
        location: 'Current Location',
        temp: 72,
        condition: 'Partly Cloudy',
        windSpeed: 12,
        humidity: 65,
        uvIndex: 6
    };
    
    weatherCard.innerHTML = `
        <div class="weather-location">📍 ${mockWeather.location}</div>
        <div class="weather-temp">${mockWeather.temp}°F</div>
        <div class="weather-condition">${mockWeather.condition}</div>
        <div class="weather-details">
            <div class="weather-detail">
                <span class="weather-detail-label">Wind Speed</span>
                <span class="weather-detail-value">${mockWeather.windSpeed} mph</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">Humidity</span>
                <span class="weather-detail-value">${mockWeather.humidity}%</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">UV Index</span>
                <span class="weather-detail-value">${mockWeather.uvIndex}</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">Best for</span>
                <span class="weather-detail-value">Beach Day! ✅</span>
            </div>
        </div>
    `;
}

// ============================================
// 8. EVENT LISTENERS & INTERACTIONS
// ============================================

function initializeEventListeners() {
    // Find Crew Button
    const findCrewBtn = document.getElementById('findCrewBtn');
    findCrewBtn.addEventListener('click', () => {
        document.getElementById('discover').scrollIntoView({ behavior: 'smooth' });
        logAnalytic('click_find_crew');
    });
    
    // Create Event Button
    const createEventBtn = document.getElementById('createEventBtn');
    createEventBtn.addEventListener('click', () => {
        showNotification('Coming soon: Create your own cleanup event!', 'info');
        logAnalytic('click_create_event');
    });
    
    // Get Started Button
    const getStartedBtn = document.querySelector('.cta .btn-large');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            showNotification('Sign up feature coming soon!', 'info');
            logAnalytic('click_get_started');
        });
    }
    
    // Next Cleanup Map Notification Button
    const notifyMapBtn = document.getElementById('notifyMapBtn');
    if (notifyMapBtn) {
        notifyMapBtn.addEventListener('click', () => {
            handleMapNotification();
        });
    }
}

function handleMapNotification() {
    showNotification('✅ You\'ll be notified when the Pasir Ris cleanup starts!', 'success');
    logAnalytic('notify_map_cleanup', { location: 'Pasir Ris Beach' });
}

function handleJoinEvent(eventName) {
    showNotification(`🎉 Great! You're interested in ${eventName}. Coming soon: Join through your ShoreSquad account!`, 'success');
    logAnalytic('join_event', { event: eventName });
}

// ============================================
// 9. NOTIFICATIONS & FEEDBACK
// ============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    notification.textContent = message;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2D9D78' : type === 'error' ? '#FF6B6B' : '#0066CC'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ============================================
// 10. ANALYTICS & MONITORING
// ============================================

function logAnalytic(event, data = {}) {
    const payload = {
        event,
        timestamp: new Date().toISOString(),
        ...data
    };
    console.log('📊 Analytics:', payload);
    
    // In production, send to analytics service
    // sendToAnalyticsService(payload);
}

function monitorPerformance() {
    if ('PerformanceObserver' in window) {
        try {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach((entry) => {
                    if (entry.duration > 3000) {
                        console.warn('⚠️ Slow operation detected:', {
                            name: entry.name,
                            duration: entry.duration.toFixed(2) + 'ms'
                        });
                    }
                });
            });
            observer.observe({ entryTypes: ['navigation', 'resource', 'measure'] });
        } catch (error) {
            console.log('Performance monitoring not fully supported');
        }
    }
}

// ============================================
// 11. CONTENT LOADING
// ============================================

function loadInitialContent() {
    // Display initial events
    displayInitialEvents();
    
    // Load default weather
    loadWeather({ lat: 34.0195, lng: -118.4912 }); // Santa Monica default
    
    // Lazy load images
    if ('IntersectionObserver' in window && config.FEATURES.LAZY_LOADING) {
        lazyLoadImages();
    }
}

function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// 12. UTILITY FUNCTIONS
// ============================================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// ============================================
// 13. CSS ANIMATIONS (injected dynamically)
// ============================================

const animationStyles = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = animationStyles;
document.head.appendChild(styleSheet);

// ============================================
// 14. SERVICE WORKER REGISTRATION (optional)
// ============================================

if ('serviceWorker' in navigator && config.FEATURES.GEOLOCATION) {
    // Service worker registration can be added here for offline support
    // navigator.serviceWorker.register('sw.js').catch(() => {});
}

// ============================================
// 15. ERROR HANDLING & DEBUGGING
// ============================================

window.addEventListener('error', (event) => {
    console.error('❌ Error caught:', event.error);
    logAnalytic('error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno
    });
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('❌ Unhandled rejection:', event.reason);
    logAnalytic('unhandled_rejection', {
        reason: String(event.reason)
    });
});

console.log('🌊 ShoreSquad v1.0 - Ocean Conservation Starts Here!');
