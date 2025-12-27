// Dil Değiştirme Sistemi - Responsive
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌐 Dil sistemi başlatılıyor...');
    
    // Varsayılan dil
    const defaultLanguage = 'tr';
    
    // Kayıtlı dili al veya varsayılanı kullan
    const savedLanguage = localStorage.getItem('language') || defaultLanguage;
    
    // Dili uygula
    applyLanguage(savedLanguage);
    
    // Dil değiştirici event'leri
    setupLanguageSwitchers();
    
    console.log('✅ Dil sistemi hazır');
});

// Dili uygula
function applyLanguage(language) {
    console.log('🌐 Dil uygulanıyor:', language);
    
    // HTML lang attribute'unu güncelle
    document.documentElement.lang = language;
    
    // LocalStorage'a kaydet
    localStorage.setItem('language', language);
    
    // Dil butonlarını güncelle
    updateLanguageButtons(language);
    
    // Dil değişikliği event'i gönder
    dispatchLanguageChangeEvent(language);
    
    // Dil'e göre içerikleri güncelle
    updateContentForLanguage(language);
}

// Dil değiştirici event'leri ayarla
function setupLanguageSwitchers() {
    // Masaüstü dil seçenekleri
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', function() {
            const language = this.getAttribute('data-lang');
            applyLanguage(language);
        });
    });
    
    // Mobil dil seçenekleri
    document.querySelectorAll('.mobile-lang-option').forEach(option => {
        option.addEventListener('click', function() {
            const language = this.getAttribute('data-lang');
            applyLanguage(language);
            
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
}

// Dil butonlarını güncelle
function updateLanguageButtons(language) {
    // Masaüstü dil butonunu güncelle
    const currentLangBtn = document.getElementById('currentLangBtn');
    if (currentLangBtn) {
        const flagImg = currentLangBtn.querySelector('img');
        const langSpan = currentLangBtn.querySelector('span');
        
        if (flagImg && langSpan) {
            flagImg.src = `images/flags/${language}.png`;
            flagImg.alt = getLanguageName(language);
            langSpan.textContent = language.toUpperCase();
        }
    }
    
    // Tüm dil seçeneklerini güncelle
    document.querySelectorAll('.lang-option, .mobile-lang-option').forEach(option => {
        const optionLang = option.getAttribute('data-lang');
        option.classList.toggle('active', optionLang === language);
        
        // ARIA etiketlerini güncelle
        if (optionLang === language) {
            option.setAttribute('aria-pressed', 'true');
        } else {
            option.setAttribute('aria-pressed', 'false');
        }
    });
}

// Dil adını al
function getLanguageName(language) {
    const languageNames = {
        'tr': 'Türkçe',
        'en': 'English',
        'ar': 'العربية'
    };
    
    return languageNames[language] || language;
}

// Dil değişikliği event'i gönder
function dispatchLanguageChangeEvent(language) {
    const event = new CustomEvent('languagechange', {
        detail: { language: language }
    });
    document.dispatchEvent(event);
}

// Dil'e göre içerikleri güncelle
function updateContentForLanguage(language) {
    // Bu fonksiyon dil dosyaları yüklendiğinde çalışacak
    // Şimdilik sadece konsola yazıyoruz
    console.log('🌐 Dil içerikleri güncelleniyor:', language);
    
    // Dil değişikliğini kullanıcıya bildir
    showLanguageChangeMessage(language);
}

// Dil değişti mesajı göster
function showLanguageChangeMessage(language) {
    const messages = {
        'tr': 'Dil Türkçe olarak değiştirildi',
        'en': 'Language changed to English',
        'ar': 'تم تغيير اللغة إلى العربية'
    };
    
    // Toast mesajı göster
    showLanguageToast(messages[language] || 'Dil değiştirildi');
}

// Dil toast mesajı göster
function showLanguageToast(message) {
    // Eski toast'ları temizle
    const oldToasts = document.querySelectorAll('.language-toast');
    oldToasts.forEach(toast => toast.remove());
    
    // Yeni toast oluştur
    const toast = document.createElement('div');
    toast.className = 'language-toast';
    toast.textContent = message;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    
    // Stil belirle
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--bg-card);
        color: var(--text-primary);
        padding: 12px 20px;
        border-radius: var(--border-radius);
        font-weight: 500;
        z-index: var(--z-tooltip);
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        box-shadow: var(--shadow-lg);
        max-width: 90%;
        width: max-content;
        border: 1px solid var(--border-color);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-size: 0.875rem;
    `;
    
    // Mobil için stil ayarları
    if (window.innerWidth < 768) {
        toast.style.width = 'calc(100% - 2rem)';
        toast.style.maxWidth = 'none';
        toast.style.left = '1rem';
        toast.style.right = '1rem';
        toast.style.transform = 'translateX(0)';
    }
    
    document.body.appendChild(toast);
    
    // Toast'ı 3 saniye sonra kaldır
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3000);
}

// Global fonksiyonlar
window.changeLanguage = function(language) {
    if (['tr', 'en', 'ar'].includes(language)) {
        applyLanguage(language);
    }
};

window.getCurrentLanguage = function() {
    return localStorage.getItem('language') || 'tr';
};