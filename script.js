// Basit slider ve modal kontrolü
(function() {
  // Loading screen
  const loadingScreen = document.getElementById('loadingScreen');
  const loadingText = loadingScreen?.querySelector('.loading-text');
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += 5;
    if (loadingText) loadingText.textContent = progress + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loadingScreen?.classList.add('hidden');
      }, 200);
    }
  }, 100); // 2000ms / 20 steps = 100ms

  // Lucide init for inline icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  const slider = document.querySelector('.slider');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  const intervalMs = Number(slider?.dataset.autoplay || 0) || 5000;
  let activeIndex = 0;
  let timerId = null;

  function setActive(index) {
    slides.forEach((el, i) => el.classList.toggle('is-active', i === index));
    dots.forEach((el, i) => el.classList.toggle('is-active', i === index));
    activeIndex = index;
  }

  function next() {
    const nextIndex = (activeIndex + 1) % slides.length;
    setActive(nextIndex);
  }

  function startAuto() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(next, intervalMs);
  }

  if (slides.length > 0) {
    dots.forEach((dot, i) => dot.addEventListener('click', () => {
      setActive(i);
      startAuto();
    }));
    startAuto();
  }

  // Modal
  const modal = document.getElementById('teklifModal');
  const openers = Array.from(document.querySelectorAll('.js-open-modal'));
  const closers = Array.from(document.querySelectorAll('.js-close-modal'));

  function openModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openers.forEach(btn => btn.addEventListener('click', openModal));
  closers.forEach(btn => btn.addEventListener('click', closeModal));
  modal?.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) closeModal();
  });

  // Wizard logic
  const wizard = modal?.querySelector('.wizard');
  const steps = wizard ? Array.from(wizard.querySelectorAll('.wizard-step')) : [];
  const nextButtons = wizard ? Array.from(wizard.querySelectorAll('.wizard-next')) : [];
  const summaryList = wizard?.querySelector('#wizardSummary');
  const progressFill = wizard?.querySelector('.progress-fill');
  const progressSteps = wizard ? Array.from(wizard.querySelectorAll('.progress-step')) : [];
  let currentStepIndex = steps.findIndex(s => s.classList.contains('is-active')) || 0;

  function updateProgress(index) {
    const percentage = ((index + 1) / steps.length) * 100;
    if (progressFill) progressFill.style.width = percentage + '%';
    progressSteps.forEach((el, i) => el.classList.toggle('active', i <= index));
  }

  function goToStep(index) {
    if (!steps.length) return;
    steps.forEach((s, i) => s.classList.toggle('is-active', i === index));
    currentStepIndex = index;
    updateProgress(index);
    // Re-init lucide icons after DOM change
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  nextButtons.forEach(btn => btn.addEventListener('click', () => {
    if (!steps.length) return;
    const isLast = currentStepIndex >= steps.length - 1;
    if (!isLast) {
      goToStep(currentStepIndex + 1);
    }
    if (currentStepIndex === steps.length - 1) {
      // build summary and send to Telegram
      if (summaryList) {
        summaryList.innerHTML = '<li style="opacity: 0.7;">📤 Gönderiliyor...</li>';
        
        const fullName = modal.querySelector('input[name="fullName"]')?.value.trim();
        const dateVal = modal.querySelector('input[name="eventDate"]')?.value;
        const services = Array.from(modal.querySelectorAll('input[name="services"]:checked')).map(el => el.value);
        
        // Telegram'a gönder
        const telegramData = {
          fullName: fullName,
          eventDate: dateVal,
          services: services
        };
        
        sendToTelegram(telegramData).then(success => {
          summaryList.innerHTML = '';
          
          if (success) {
            const items = [
              fullName && `✓ Ad Soyad: ${fullName}`,
              dateVal && `✓ Tarih: ${new Date(dateVal).toLocaleDateString('tr-TR')}`,
              services.length ? `✓ Hizmetler: ${services.join(', ')}` : null,
            ].filter(Boolean);
            items.forEach(text => {
              const li = document.createElement('li');
              li.textContent = text;
              summaryList.appendChild(li);
            });
            
            // Başarı mesajı ekle
            const successMsg = document.createElement('li');
            successMsg.style.color = '#c66868';
            successMsg.style.fontWeight = '600';
            successMsg.style.marginTop = '12px';
            successMsg.textContent = '✅ Talebiniz başarıyla iletildi!';
            summaryList.appendChild(successMsg);
          } else {
            const errorLi = document.createElement('li');
            errorLi.style.color = '#ff6b6b';
            errorLi.textContent = '❌ Gönderim başarısız. Lütfen tekrar deneyin veya bizi arayın.';
            summaryList.appendChild(errorLi);
          }
        });
      }
    }
  }));

  // Reset wizard on open
  openers.forEach(btn => btn.addEventListener('click', () => {
    goToStep(0);
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }));
})();


