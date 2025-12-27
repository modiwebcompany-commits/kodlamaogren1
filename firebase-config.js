// Firebase yapılandırması - YÖNLENDİRME DESTEKLİ
console.log('🔥 Firebase config yükleniyor...');

// Firebase yapılandırma bilgileri
const firebaseConfig = {
    apiKey: "AIzaSyA29gtFwwNfGY8V01IFqXh50ZEYWPMzdsg",
    authDomain: "kodlama-ogrenme.firebaseapp.com",
    projectId: "kodlama-ogrenme",
    storageBucket: "kodlama-ogrenme.firebasestorage.app",
    messagingSenderId: "692489859170",
    appId: "1:692489859170:web:e8d1017a4a87b5bbf1e13b",
    measurementId: "G-S61QVYX9KC"
};

// Firebase'i başlat
try {
    // Firebase zaten başlatılmış mı kontrol et
    if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length) {
            // Firebase başlat
            firebase.initializeApp(firebaseConfig);
            console.log('✅ Firebase başarıyla başlatıldı!');
        } else {
            console.log('✅ Firebase zaten başlatılmış');
        }
        
        // Global erişim için
        window.firebaseApp = firebase;
        
        // Test için auth durumunu kontrol et
        firebase.auth().onAuthStateChanged(function(user) {
            if (user) {
                console.log('👤 Oturum açık:', user.email);
            } else {
                console.log('👤 Oturum kapalı');
            }
        });
    } else {
        console.error('❌ Firebase SDK yüklenmedi!');
    }
} catch (error) {
    console.error('❌ Firebase başlatma hatası:', error);
}

// Başarı mesajı
console.log('✅ Firebase config tamamlandı');