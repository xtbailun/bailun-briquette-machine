(() => {
  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero Electric / Diesel configuration switcher
  const heroImg = document.getElementById('heroShowcaseImg');
  const heroLabel = document.getElementById('heroStageLabel');
  const switchBtns = document.querySelectorAll('.switch-btn');

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      if (heroImg && btn.dataset.img) {
        heroImg.src = btn.dataset.img;
        heroImg.alt = btn.dataset.alt || heroImg.alt;
      }
      if (heroLabel && btn.dataset.label) {
        heroLabel.innerHTML = btn.dataset.label;
      }
    });
  });

  // Capacity estimator & spec table model highlighter
  const models = [
    { id: 'BLM-300', maxDaily: 32, meta: '3–4 t/h · 4 kW (220V 1-Ph / 3-Ph) · 300 mm roller' },
    { id: 'BLM-350', maxDaily: 42, meta: '4–5 t/h · 5.5 kW · 300 mm roller' },
    { id: 'BLM-400', maxDaily: 68, meta: '6–8 t/h · 7.5 kW · 400 mm roller' },
    { id: 'BLM-500', maxDaily: 120, meta: '13–15 t/h · 11 kW · 500 mm roller' },
    { id: 'BLM-650', maxDaily: 999, meta: '15–20 t/h · 37 kW · 650 mm roller' },
  ];

  const rangeInput = document.getElementById('dailyOutputRange');
  const rangeVal = document.getElementById('dailyOutputVal');
  const recModelName = document.getElementById('recModelName');
  const recModelMeta = document.getElementById('recModelMeta');
  const specTable = document.getElementById('specTable');

  function highlightModel(modelId) {
    if (!specTable) return;
    specTable.querySelectorAll('[data-model]').forEach((cell) => {
      cell.classList.toggle('is-highlighted', cell.dataset.model === modelId);
    });
  }

  if (rangeInput) {
    const updateRecommendation = () => {
      const daily = Number(rangeInput.value);
      if (rangeVal) rangeVal.textContent = `${daily} tons / day`;
      const picked = models.find((m) => daily <= m.maxDaily) || models[models.length - 1];
      if (recModelName) recModelName.textContent = picked.id;
      if (recModelMeta) recModelMeta.textContent = picked.meta;
      highlightModel(picked.id);
    };
    rangeInput.addEventListener('input', updateRecommendation);
    updateRecommendation();
  }

  // Quick-select buttons pre-fill the simple inquiry box and scroll to #quote
  const rfqNotes = document.getElementById('rfqNotes');
  const rfqName = document.getElementById('rfqName');
  const quoteSection = document.getElementById('quote');
  const pickedPrefs = { model: '', power: '', pressing: '' };

  function syncQuickNote() {
    if (!rfqNotes) return;
    const parts = [pickedPrefs.model, pickedPrefs.power, pickedPrefs.pressing].filter(Boolean);
    if (parts.length) {
      rfqNotes.value = `Interested in: ${parts.join(' · ')}`;
    }
  }

  document.querySelectorAll('.select-model-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.model) {
        pickedPrefs.model = btn.dataset.model;
        highlightModel(btn.dataset.model);
        syncQuickNote();
      }
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
      if (rfqName) rfqName.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll('.select-power-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.power) {
        pickedPrefs.power = btn.dataset.power;
        syncQuickNote();
      }
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
      if (rfqName) rfqName.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll('.select-hydraulic-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      pickedPrefs.pressing = 'Custom Hydraulic Version';
      syncQuickNote();
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
      if (rfqName) rfqName.focus({ preventScroll: true });
    });
  });

  // Simple contact form validation & automatic FormSubmit email delivery
  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const rfqSubmitBtn = document.getElementById('rfqSubmitBtn');

  if (quoteForm && formFeedback) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('rfqName').value.trim();
      const phone = document.getElementById('rfqPhone').value.trim();
      const email = document.getElementById('rfqEmail').value.trim();
      const notes = rfqNotes ? rfqNotes.value.trim() : '';

      if (!name || !phone || !email || !email.includes('@')) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = 'Please enter your name, Phone / WhatsApp number, and a valid email address.';
        return;
      }

      const subject = `New Briquette Machine Inquiry from ${name}`;
      const inquiryText =
        `Hello George, I would like to inquire about BLM Series Briquette Machines:\n\n` +
        `- Name: ${name}\n` +
        `- Phone / WhatsApp: ${phone}\n` +
        `- Email: ${email}\n` +
        (notes ? `- Message: ${notes}\n` : '') +
        `\nThank you.`;
      const mailtoHref = `mailto:George@xtbailun.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryText)}`;
      const waHref = `https://wa.me/8615003198857?text=${encodeURIComponent(inquiryText)}`;

      if (rfqSubmitBtn) {
        rfqSubmitBtn.disabled = true;
        rfqSubmitBtn.textContent = 'Sending Inquiry...';
      }

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback';
      formFeedback.innerHTML = 'Sending your inquiry to <strong>George@xtbailun.com</strong>...';

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      try {
        const res = await fetch('https://formsubmit.co/ajax/George@xtbailun.com', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            Name: name,
            'Phone / WhatsApp': phone,
            Email: email,
            Message: notes || 'General quote inquiry',
          }),
        });

        clearTimeout(timeoutId);
        const data = await res.json().catch(() => ({}));
        const delivered = res.ok && data.success !== 'false' && data.success !== false;

        if (!delivered) {
          throw new Error(data.message || `HTTP ${res.status}`);
        }

        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback';
        formFeedback.innerHTML =
          `<strong>Inquiry Sent Successfully!</strong><br />` +
          `Thank you, <strong>${name}</strong>. We received your Phone / WhatsApp (<strong>${phone}</strong>) and email, and will contact you shortly.<br />` +
          `<div class="feedback-actions">` +
          `<a class="btn-feedback btn-feedback-wa" href="${waHref}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp (+86 150 0319 8857)</a>` +
          `</div>`;
        quoteForm.reset();
      } catch (err) {
        clearTimeout(timeoutId);
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback';
        formFeedback.innerHTML =
          `<strong>Ready to Send &mdash; Choose Instant Contact:</strong><br />` +
          `Name: <strong>${name}</strong> &middot; Phone/WhatsApp: <strong>${phone}</strong> &middot; Email: <strong>${email}</strong>` +
          `<div class="feedback-actions">` +
          `<a class="btn-feedback btn-feedback-wa" href="${waHref}" target="_blank" rel="noopener noreferrer">Send via WhatsApp (+86 150 0319 8857)</a>` +
          `<a class="btn-feedback btn-feedback-mail" href="${mailtoHref}">Send via Email (George@xtbailun.com)</a>` +
          `</div>`;
      } finally {
        if (rfqSubmitBtn) {
          rfqSubmitBtn.disabled = false;
          rfqSubmitBtn.textContent = 'Send Inquiry Now';
        }
      }
    });
  }
})();
