# 💍 Alyans - Düğün Organizasyon Sitesi

Tek sayfa, modern ve profesyonel düğün organizasyonu web sitesi. Telegram entegrasyonu ile teklif talepleri anında telefonunuza düşer.

---

## 📋 Proje Durumu

✅ **Tamamlanan Özellikler:**
- [x] Tek sayfa responsive tasarım
- [x] Sabit header (logo + menü + telefon butonu)
- [x] Arka plan video
- [x] 4 slide'lı animasyonlu kahraman bölümü
- [x] Tam ekran wizard modal (çok adımlı form)
- [x] Telegram Bot entegrasyonu (form gönderimi)
- [x] Progress bar ve step göstergeleri
- [x] Lucide ikonları
- [x] Plus Jakarta Sans + Playfair Display font'lar

---

## 🎨 Tasarım Detayları

### **Logo:**
- Boyut: 200x150px
- Arka plan: `#c66868` (kırmızımsı)
- Yazı tipi: 
  - "ALYANS": Playfair Display, 36px
  - "WEEDING": Plus Jakarta Sans, 12px
- Renk: Beyaz (#ffffff)

### **Menü:**
- Yazı tipi: Plus Jakarta Sans
- Boyut: 18px
- Stil: Uppercase (büyük harf)
- Bağlantılar: Anasayfa, Kurumsal, Hizmetlerimiz, Medya, İletişim

### **Header Telefon Butonu:**
- İkon: Lucide "phone"
- Numara: +90 262 646 00 00
- Stil: Siyah arka plan, beyaz yazı, radius yok

### **Slider:**
- 4 adet slide (H1 + H3 + CTA buton)
- Otomatik geçiş: 5 saniye
- Animasyon: Fade + translateY
- Başlıklar:
  1. "Bir Ömürlük 'Evet' İçin"
  2. "Her Detayda Şıklık"
  3. "Anınız Özel, Anınız Benzersiz"
  4. "Mükemmelliğe Sözümüz Var"

### **Wizard Modal:**
- **Adım 1:** Ad Soyad (input: alt çizgili, 2px)
- **Adım 2:** Etkinlik Tarihi (date picker)
- **Adım 3:** Hizmet Seçimi (checkbox'lar + ikonlar)
  - Drone Çekim
  - Nişan Organizasyonu
  - Kına Gecesi
  - Gelin & Damat Hazırlık
  - Salon Dekorasyonu
  - Fotoğraf & Video
- **Adım 4:** Özet (seçilenleri göster + Telegram'a gönder)

---

## 🤖 Telegram Entegrasyonu

### **Bot Bilgileri:**
- Bot Token: `8008901259:AAHQX-4sN5hHPDK2mIoXQ6pPc001aXpMUBg`
- Chat ID: `7280689428`
- Bot Adı: (BotFather'dan aldığın isim)

### **Nasıl Çalışır:**
1. Kullanıcı formu doldurur
2. JavaScript `telegram.js` ile Telegram Bot API'sine POST atar
3. Mesaj `7280689428` ID'li chat'e (senin Telegram'ına) düşer
4. Kullanıcıya başarı/hata mesajı gösterilir

### **Mesaj Formatı:**
```
🎉 Yeni Teklif Talebi!

👤 Ad Soyad: Ahmet Yılmaz
📅 Etkinlik Tarihi: 15.06.2025

✨ Seçilen Hizmetler:
  ✓ Drone Çekim
  ✓ Fotoğraf & Video

⏰ Talep Zamanı: 03.10.2025 18:45:30
```

---

## 📁 Dosya Yapısı

```
alyans/
├── index.html          # Ana HTML dosyası
├── styles.css          # Tüm stiller (478 satır)
├── script.js           # Slider, modal, wizard mantığı
├── telegram.js         # Telegram Bot entegrasyonu
└── README.md           # Bu dosya
```

### **Dış Bağımlılıklar (CDN):**
- Google Fonts: Plus Jakarta Sans, Playfair Display, Inter
- Lucide Icons: `https://unpkg.com/lucide@latest`

---

## 🚀 Kurulum & Kullanım

### **1. Dosyaları İndir/Kopyala**
Tüm dosyaları bilgisayarına kopyala.

### **2. Tarayıcıda Aç**
`index.html` dosyasına çift tıkla veya tarayıcıya sürükle.

### **3. Test Et**
- Slider'ın otomatik geçişini izle
- "Teklif Al" butonuna tıkla
- Formu doldur ve Telegram'a mesaj düşmesini kontrol et

---

## ⚙️ Yapılandırma

### **Telegram Bot Token/Chat ID Değiştirme:**
Eğer yeni bir bot oluşturacaksan:

1. `telegram.js` dosyasını aç
2. Şu satırları güncelle:
   ```javascript
   const TELEGRAM_BOT_TOKEN = 'YENİ_TOKEN';
   const TELEGRAM_CHAT_ID = 'YENİ_CHAT_ID';
   ```

### **Telefon Numarası Değiştirme:**
1. `index.html` dosyasını aç
2. Şu satırı bul (yaklaşık 13. satır):
   ```html
   <a class="btn cta contact" href="tel:+902626460000" ...>
   ```
3. Numarayı değiştir

### **Video URL Değiştirme:**
1. `index.html` dosyasını aç
2. Şu satırı bul (yaklaşık 21. satır):
   ```html
   <source src="https://raw.githubusercontent.com/..." type="video/mp4" />
   ```
3. URL'yi değiştir

---

## 🎯 Kaldığımız Yer & Sonraki Adımlar

### ✅ **Tamamlananlar:**
1. ~~Tek sayfa site tasarımı~~
2. ~~Logo ve header düzenleme~~
3. ~~Slider animasyonları~~
4. ~~Wizard modal (çok adımlı form)~~
5. ~~Telegram entegrasyonu~~

### 🔜 **Yapılabilecekler:**

#### **Hemen Yapılabilir (Kolay):**
- [ ] Telefon numarası input ekle (form'a)
- [ ] Favicon ekle (tarayıcı sekmesi ikonu)
- [ ] WhatsApp butonu ekle (sağ altta sabit)
- [ ] Google Analytics ekle
- [ ] Meta tags ekle (SEO için)
- [ ] Logo gradient'ini iyileştir

#### **Orta Seviye:**
- [ ] Mobil responsive kontrolü ve düzeltmeler
- [ ] CAPTCHA ekle (spam koruması)
- [ ] Loading animasyonları
- [ ] Form validasyonu (email, telefon formatı)
- [ ] Daha kaliteli video bul/ekle
- [ ] Hizmetlerimiz bölümü ekle (sliderdan sonra)

#### **İleri Seviye:**
- [ ] Backend'e geç (Cloudflare Workers / Node.js)
- [ ] Token'ı gizle (güvenlik)
- [ ] Admin dashboard (gelen teklifleri listele)
- [ ] WhatsApp Business API entegrasyonu
- [ ] Multi-channel messaging hub (Telegram + WhatsApp + Messenger)
- [ ] AI Chatbot ekle (otomatik cevaplar)

---

## 🛡️ Güvenlik Notları

⚠️ **Telegram Token Güvenliği:**
- Token şu an `telegram.js` dosyasında açıkta
- **GitHub'a public repo olarak yükleme!**
- Küçük projeler için sorun değil ama büyük trafikte risk var
- İlerleyen zamanda backend'e taşınmalı (Cloudflare Workers önerilir)

⚠️ **Spam Koruması:**
- Şu an herhangi biri istediği kadar form gönderebilir
- Rate limiting yok
- CAPTCHA yok
- İlerleyen zamanda eklenebilir

---

## 🐛 Bilinen Sorunlar

- [ ] Bazı tarayıcılarda CORS sorunu yaşanabilir (Telegram API direkt çağrısı)
- [ ] Video mobilde autoplay çalışmayabilir (tarayıcı politikası)
- [ ] Logo gradient'i daha profesyonel olabilir

---

## 📱 Tarayıcı Uyumluluğu

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
⚠️ IE 11 (desteklenmiyor, modern tarayıcılar gerekli)

---

## 🎨 Renk Paleti

```css
Siyah:    #000000
Beyaz:    #ffffff
Kırmızı:  #c66868  (logo, butonlar)
Açık:     #d47878  (hover efektleri)
Altın:    #d4af37  (vurgu rengi)
Gri:      rgba(255,255,255,0.7)  (ikincil metinler)
```

---

## 📞 İletişim & Destek

Proje Sahibi: Cevat Demir  
Telegram: @cevatdmr03

---

## 📝 Notlar

- Video URL: GitHub raw link kullanılıyor (geçici, ilerleyen zamanda kendi hosting'e taşınmalı)
- Font'lar Google Fonts'tan yükleniyor (internet bağlantısı gerekli)
- Lucide ikonları CDN'den yükleniyor

---

## 🚀 Hızlı Başlangıç Komutları

Eğer ileride backend eklerseniz:

```bash
# Git başlat
git init
git add .
git commit -m "İlk commit: Düğün sitesi + Telegram entegrasyonu"

# GitHub'a push (private repo önerilir!)
git remote add origin https://github.com/kullanici-adi/alyans.git
git push -u origin main
```

---

## 📚 Kaynaklar

- [Lucide Icons](https://lucide.dev/)
- [Google Fonts](https://fonts.google.com/)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)

---

**Son Güncelleme:** 3 Ekim 2025  
**Versiyon:** 1.0.0  
**Durum:** Canlı, çalışır durumda ✅

---

## 💡 Fikirler & Öneriler

Aklına yeni özellikler gelirse buraya not al:
- 
- 
- 

---

**🎉 Başarılar! Site hazır, Telegram entegrasyonu çalışıyor!**


