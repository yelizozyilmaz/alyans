// telegram.js - Telegram Bot Entegrasyonu
const TELEGRAM_BOT_TOKEN = '8008901259:AAHQX-4sN5hHPDK2mIoXQ6pPc001aXpMUBg';
const TELEGRAM_CHAT_ID = '7280689428';
const TELEGRAM_ENABLED = false;  // ← false = kapalı, true = açık

async function sendToTelegram(data) {
  // Eğer Telegram kapalıysa, sadece console'a yaz ve başarılı dön
  if (!TELEGRAM_ENABLED) {
    console.log('📱 Telegram KAPALI - Mesaj gönderilmedi');
    console.log('Gönderilecek veri:', data);
    return true;  // Test için başarılı olarak dön
  }
  const message = formatMessage(data);
  
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      })
    });
    
    const result = await response.json();
    
    if (!result.ok) {
      console.error('Telegram API hatası:', result);
    }
    
    return result.ok;
  } catch (error) {
    console.error('Telegram gönderim hatası:', error);
    return false;
  }
}

function formatMessage(data) {
  let message = '🎉 <b>Yeni Teklif Talebi!</b>\n\n';
  
  if (data.fullName) {
    message += `👤 <b>Ad Soyad:</b> ${data.fullName}\n`;
  }
  
  if (data.eventDate) {
    const date = new Date(data.eventDate);
    message += `📅 <b>Etkinlik Tarihi:</b> ${date.toLocaleDateString('tr-TR')}\n`;
  }
  
  if (data.services && data.services.length > 0) {
    message += `\n✨ <b>Seçilen Hizmetler:</b>\n`;
    data.services.forEach(service => {
      message += `  ✓ ${service}\n`;
    });
  }
  
  const now = new Date();
  message += `\n⏰ <b>Talep Zamanı:</b> ${now.toLocaleString('tr-TR')}`;
  
  return message;
}

