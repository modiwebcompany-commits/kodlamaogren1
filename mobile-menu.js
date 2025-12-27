// Mobil Menü Kontrolü - Tam Çalışan Versiyon
document.addEventListener('DOMContentLoaded', function() {
    console.log('📱 Mobil menü sistemi başlatılıyor...');
    
    // Elementleri seç
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const menuOverlay = document.getElementById('menuOverlay');
    const closeMobileMenu = document.getElementById('closeMobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Hamburger menüyü aç
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('🍔 Hamburger menü açılıyor...');
            openMobileMenu();
        });
    }
    
    // Menüyü kapat
    if (closeMobileMenu) {
        closeMobileMenu.addEventListener('click', closeMobileMenuFunc);
    }
    
    // Overlay'e tıklayarak kapat
    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMobileMenuFunc);
    }
    
    // Mobil menü linklerine tıklayınca kapat
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenuFunc();
        });
    });
    
    // ESC tuşuyla kapat
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            closeMobileMenuFunc();
        }
    });
    
    // Mobil menüyü aç
    function openMobileMenu() {
        mobileNav.classList.add('active');
        menuOverlay.classList.add('active');
        mobileMenuToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
        console.log('✅ Mobil menü açıldı');
    }
    
    // Mobil menüyü kapat
    function closeMobileMenuFunc() {
        mobileNav.classList.remove('active');
        menuOverlay.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = 'auto';
        console.log('❌ Mobil menü kapandı');
    }
    
    // Pencere boyutu değiştiğinde menüyü kontrol et
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth >= 1024) {
                // Masaüstü boyutunda menüyü kapat
                closeMobileMenuFunc();
            }
        }, 250);
    });
    
    // Sayfa yüklendiğinde mobil menüyü kontrol et
    if (window.innerWidth >= 1024) {
        // Masaüstü görünümünde mobil menüyü kapat
        closeMobileMenuFunc();
    }
    
    // Scroll durumunda header'ı güncelle
    let lastScrollTop = 0;
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
            
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                // Aşağı scroll - header'ı gizle
                header.style.transform = 'translateY(-100%)';
            } else {
                // Yukarı scroll - header'ı göster
                header.style.transform = 'translateY(0)';
            }
        } else {
            header.classList.remove('scrolled');
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    console.log('✅ Mobil menü sistemi hazır');
});