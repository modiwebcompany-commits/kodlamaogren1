// Authentication işlemleri - Responsive Optimizasyonlu
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔐 Auth sistemi başlatılıyor...');
    
    // Firebase durumunu kontrol et
    if (typeof firebase === 'undefined') {
        console.error('❌ Firebase yüklenmedi!');
        showMessage('Firebase yüklenemedi. Lütfen internet bağlantınızı kontrol edin.', 'error');
        return;
    }
    
    // Persistence (kalıcı oturum) ayarını yap
    initPersistence();
    
    // Kullanıcı durumunu dinle
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            console.log('✅ Kullanıcı oturum açtı:', user.email);
            updateUserInfo(user);
        } else {
            console.log('❌ Kullanıcı giriş yapmadı');
        }
    });
    
    // Giriş formu
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Kayıt formu
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }
    
    // Çıkış butonu
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    console.log('✅ Auth sistemi hazır');
});

// Persistence (kalıcı oturum) başlat
async function initPersistence() {
    try {
        await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL);
        console.log('✅ Persistence ayarlandı: LOCAL');
    } catch (error) {
        console.error('❌ Persistence ayarlanamadı:', error);
    }
}

// Giriş işlemi
async function handleLogin() {
    try {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const loginButton = document.querySelector('#loginForm button[type="submit"]');
        
        if (!email || !password) {
            showMessage('Lütfen tüm alanları doldurun.', 'error');
            return;
        }
        
        console.log('🔑 Giriş deneniyor:', email);
        
        // Show loading state
        if (loginButton) {
            const originalText = loginButton.innerHTML;
            loginButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Giriş Yapılıyor...';
            loginButton.disabled = true;
        }
        
        // Firebase authentication
        const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
        
        showMessage('✅ Giriş başarılı! Yönlendiriliyorsunuz...', 'success');
        
        setTimeout(() => {
            window.location.href = 'sistem/index.html';
        }, 1500);
        
    } catch (error) {
        console.error('❌ Giriş hatası:', error);
        
        let errorMessage = 'Giriş başarısız. ';
        switch(error.code) {
            case 'auth/user-not-found':
                errorMessage += 'Bu e-posta ile kayıtlı kullanıcı bulunamadı.';
                break;
            case 'auth/wrong-password':
                errorMessage += 'Yanlış şifre.';
                break;
            case 'auth/too-many-requests':
                errorMessage += 'Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin.';
                break;
            case 'auth/network-request-failed':
                errorMessage += 'Ağ bağlantısı hatası. İnternet bağlantınızı kontrol edin.';
                break;
            default:
                errorMessage += error.message;
        }
        
        showMessage(errorMessage, 'error');
        
        // Reset button
        const loginButton = document.querySelector('#loginForm button[type="submit"]');
        if (loginButton) {
            loginButton.disabled = false;
            loginButton.innerHTML = 'Giriş Yap';
        }
    }
}

// Kayıt işlemi
async function handleRegister() {
    try {
        // Form değerlerini al
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword')?.value || '';
        const firstName = document.getElementById('firstName')?.value || '';
        const lastName = document.getElementById('lastName')?.value || '';
        const registerButton = document.querySelector('#registerForm button[type="submit"]');
        
        // Validasyon
        if (!email || !password) {
            showMessage('Lütfen tüm alanları doldurun.', 'error');
            return;
        }
        
        if (confirmPassword && password !== confirmPassword) {
            showMessage('Şifreler eşleşmiyor.', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage('Şifre en az 6 karakter olmalıdır.', 'error');
            return;
        }
        
        console.log('📝 Kayıt deneniyor:', email);
        
        // Show loading state
        if (registerButton) {
            const originalText = registerButton.innerHTML;
            registerButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Hesap Oluşturuluyor...';
            registerButton.disabled = true;
        }
        
        // Firebase kayıt
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Kullanıcı profilini güncelle
        await user.updateProfile({
            displayName: `${firstName} ${lastName}`.trim() || email.split('@')[0]
        });
        
        // Firestore'a kullanıcı verilerini kaydet
        await firebase.firestore().collection('users').doc(user.uid).set({
            firstName: firstName,
            lastName: lastName,
            email: email,
            displayName: `${firstName} ${lastName}`.trim() || email.split('@')[0],
            createdAt: new Date(),
            lastLogin: new Date(),
            role: 'student',
            emailVerified: false
        });
        
        // E-posta doğrulama gönder
        await user.sendEmailVerification();
        
        showMessage('✅ Kayıt başarılı! Hesabınıza yönlendiriliyorsunuz...', 'success');
        
        setTimeout(() => {
            window.location.href = 'sistem/index.html';
        }, 3000);
        
    } catch (error) {
        console.error('❌ Kayıt hatası:', error);
        let message = 'Kayıt başarısız. ';
        switch (error.code) {
            case 'auth/email-already-in-use':
                message += 'Bu e-posta adresi zaten kullanımda.';
                break;
            case 'auth/invalid-email':
                message += 'Geçersiz e-posta adresi.';
                break;
            case 'auth/weak-password':
                message += 'Şifre çok zayıf. Daha güçlü bir şifre seçin.';
                break;
            case 'auth/network-request-failed':
                message += 'Ağ bağlantısı hatası. İnternet bağlantınızı kontrol edin.';
                break;
            default:
                message += error.message;
        }
        showMessage(message, 'error');
        
        // Reset button
        const registerButton = document.querySelector('#registerForm button[type="submit"]');
        if (registerButton) {
            registerButton.disabled = false;
            registerButton.innerHTML = 'Hesap Oluştur';
        }
    }
}

// Çıkış işlemi
async function handleLogout() {
    try {
        await firebase.auth().signOut();
        showMessage('Çıkış yapıldı. Ana sayfaya yönlendiriliyorsunuz...', 'success');
        
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    } catch (error) {
        console.error('❌ Çıkış hatası:', error);
        showMessage('Çıkış yapılırken bir hata oluştu.', 'error');
    }
}

// Kullanıcı bilgilerini güncelle
function updateUserInfo(user) {
    const userNameElements = document.querySelectorAll('#userName, .user-name');
    
    // Kullanıcı adını güncelle
    if (userNameElements.length > 0) {
        const displayName = user.displayName || user.email.split('@')[0];
        userNameElements.forEach(el => {
            el.textContent = displayName;
        });
    }
}

// Mesaj göster - Responsive uyumlu
function showMessage(text, type) {
    // Eski mesajları temizle
    const existingMessages = document.querySelectorAll('.auth-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Yeni mesaj oluştur
    const message = document.createElement('div');
    message.className = `auth-message ${type}`;
    message.textContent = text;
    message.setAttribute('role', 'alert');
    message.setAttribute('aria-live', 'assertive');
    
    // Stil ekle - responsive
    const bgColor = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6';
    message.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: ${bgColor};
        color: white;
        padding: 0.75rem 1.25rem;
        border-radius: 8px;
        font-weight: 500;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 90%;
        width: max-content;
        text-align: center;
        font-size: 0.875rem;
    `;
    
    // Mobil için stil ayarları
    if (window.innerWidth < 768) {
        message.style.width = 'calc(100% - 2rem)';
        message.style.maxWidth = 'none';
        message.style.left = '1rem';
        message.style.right = '1rem';
        message.style.transform = 'translateX(0)';
    }
    
    document.body.appendChild(message);
    
    // Animasyon stilleri
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translate(-50%, -20px);
                opacity: 0;
            }
            to {
                transform: translate(-50%, 0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translate(-50%, 0);
                opacity: 1;
            }
            to {
                transform: translate(-50%, -20px);
                opacity: 0;
            }
        }
        
        @media (max-width: 767px) {
            @keyframes slideIn {
                from {
                    transform: translateY(-20px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateY(-20px);
                    opacity: 0;
                }
            }
        }
    `;
    
    document.head.appendChild(style);
    
    // Mesajı 5 saniye sonra kaldır
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 300);
    }, 5000);
}

// Global fonksiyonlar
window.handleLogout = handleLogout;