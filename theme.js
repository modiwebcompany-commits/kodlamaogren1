// Tema Değiştirme Sistemi - Responsive Optimizasyonlu
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 Tema sistemi başlatılıyor...');
    
    // Sistem tema tercihini kontrol et
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Varsayılan tema
    let defaultTheme = 'dark';
    
    // Sistem tercihine göre tema belirle
    if (prefersDarkScheme.matches) {
        defaultTheme = 'dark';
    } else {
        defaultTheme = 'light';
    }
    
    // Kayıtlı temayı al veya varsayılanı kullan
    const savedTheme = localStorage.getItem('theme') || defaultTheme;
    
    // Temayı uygula
    applyTheme(savedTheme);
    
    // Tema değiştirici event'leri
    setupThemeSwitchers();
    
    // Sistem tema değişikliklerini dinle
    setupSystemThemeListener();
    
    console.log('✅ Tema sistemi hazır');
});

// Temayı uygula
function applyTheme(theme) {
    console.log('🎨 Tema uygulanıyor:', theme);
    
    // Body class'ını güncelle
    document.body.className = theme + '-theme';
    
    // LocalStorage'a kaydet
    localStorage.setItem('theme', theme);
    
    // Tema butonlarını güncelle
    updateThemeButtons(theme);
    
    // Meta theme-color'u güncelle
    updateThemeColorMeta(theme);
    
    // Tema değişikliği event'i gönder
    dispatchThemeChangeEvent(theme);
}

// Tema değiştirici event'leri ayarla
function setupThemeSwitchers() {
    // Tema toggle butonu
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            applyTheme(newTheme);
        });
    }
    
    // Mobil tema seçenekleri
    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            applyTheme(theme);
            
            // Mobil menüyü kapat
            const mobileNav = document.getElementById('mobileNav');
            const menuOverlay = document.getElementById('menuOverlay');
            const mobileMenuToggle = document.getElementById('mobileMenuToggle');
            
            if (mobileNav && menuOverlay && mobileMenuToggle) {
                mobileNav.classList.remove('active');
                menuOverlay.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Tema değiştirme kısayolları
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Shift + T ile tema değiştir
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
            e.preventDefault();
            const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            applyTheme(newTheme);
        }
    });
}

// Sistem tema değişikliklerini dinle
function setupSystemThemeListener() {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    prefersDarkScheme.addEventListener('change', function(e) {
        // Eğer kullanıcı manuel tema seçmemişse sistem temasını kullan
        const savedTheme = localStorage.getItem('theme');
        
        if (!savedTheme) {
            const systemTheme = e.matches ? 'dark' : 'light';
            applyTheme(systemTheme);
        }
    });
}

// Tema butonlarını güncelle
function updateThemeButtons(theme) {
    // Tema toggle butonunu güncelle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        if (theme === 'dark') {
            themeToggle.setAttribute('aria-label', 'Açık temaya geç');
        } else {
            themeToggle.setAttribute('aria-label', 'Koyu temaya geç');
        }
    }
    
    // Mobil tema seçeneklerini güncelle
    document.querySelectorAll('.theme-option').forEach(option => {
        const optionTheme = option.getAttribute('data-theme');
        option.classList.toggle('active', optionTheme === theme);
        
        // ARIA etiketlerini güncelle
        if (optionTheme === theme) {
            option.setAttribute('aria-pressed', 'true');
        } else {
            option.setAttribute('aria-pressed', 'false');
        }
    });
}

// Meta theme-color'u güncelle
function updateThemeColorMeta(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.name = 'theme-color';
        document.head.appendChild(metaThemeColor);
    }
    
    // Tema rengini belirle
    const color = theme === 'dark' ? '#0f172a' : '#f8fafc';
    metaThemeColor.content = color;
}

// Tema değişikliği event'i gönder
function dispatchThemeChangeEvent(theme) {
    const event = new CustomEvent('themechange', {
        detail: { theme: theme }
    });
    document.dispatchEvent(event);
}

// Global fonksiyonlar
window.toggleTheme = function() {
    const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
};

window.setTheme = function(theme) {
    if (theme === 'dark' || theme === 'light') {
        applyTheme(theme);
    }
};

window.getCurrentTheme = function() {
    return document.body.classList.contains('light-theme') ? 'light' : 'dark';
};