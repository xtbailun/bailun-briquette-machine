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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  if (quoteForm && formFeedback) {
    const defaultSubmitText = rfqSubmitBtn ? rfqSubmitBtn.textContent : 'Send Inquiry Now';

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

      const subject = 'New Briquette Machine Inquiry from briquette.ai.studio';
      const inquiryText =
        `Hello George, I would like to inquire about BLM Series Briquette Machines:\n\n` +
        `- Name: ${name}\n` +
        `- Phone / WhatsApp: ${phone}\n` +
        `- Email: ${email}\n` +
        (notes ? `- Inquiry Details: ${notes}\n` : '') +
        `\nThank you.`;
      const mailtoHref = `mailto:george@xtbailun.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryText)}`;
      const waHref = `https://wa.me/8615003198857?text=${encodeURIComponent(inquiryText)}`;

      const instantButtonsHtml =
        `<div class="feedback-actions">` +
        `<a class="btn-feedback btn-feedback-wa" href="${waHref}" target="_blank" rel="noopener noreferrer">Send via WhatsApp (+86 150 0319 8857)</a>` +
        `<a class="btn-feedback btn-feedback-mail" href="${mailtoHref}">Send via Email (george@xtbailun.com)</a>` +
        `</div>`;

      if (rfqSubmitBtn) {
        rfqSubmitBtn.disabled = true;
        rfqSubmitBtn.textContent = 'Sending...';
      }

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = 'Sending your inquiry...';

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);

      try {
        const res = await fetch('https://formsubmit.co/ajax/george@xtbailun.com', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name,
            phone_whatsapp: phone,
            email,
            inquiry_details: notes,
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const rawText = await res.text();
        let data = null;
        try {
          data = rawText ? JSON.parse(rawText) : null;
        } catch {
          data = null;
        }

        const isSuccess =
          res.ok &&
          data !== null &&
          (data.success === true || data.success === 'true');

        if (!isSuccess) {
          const serverMsg =
            (data && typeof data.message === 'string' && data.message.trim()) ||
            (data && typeof data.error === 'string' && data.error.trim()) ||
            rawText.trim() ||
            `HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ''}`;
          const failure = new Error(serverMsg);
          failure.serverMessage = serverMsg;
          throw failure;
        }

        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback';
        formFeedback.innerHTML =
          `<strong>Thank you! Your inquiry has been sent. We will reply soon.</strong>`;
        quoteForm.reset();
      } catch (err) {
        const isTimeout = err && err.name === 'AbortError';
        const serverResponse = isTimeout
          ? 'Request timed out after 20 seconds.'
          : (err && err.serverMessage) ||
            (err && err.message) ||
            'Unable to reach the email service.';

        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback is-error';
        formFeedback.innerHTML =
          `<strong>Automatic sending did not go through.</strong> Please use the instant buttons below to send your inquiry right away.<br />` +
          `<span>Server response: ${escapeHtml(serverResponse)}</span>` +
          instantButtonsHtml;
      } finally {
        clearTimeout(timeoutId);
        if (rfqSubmitBtn) {
          rfqSubmitBtn.disabled = false;
          rfqSubmitBtn.textContent = defaultSubmitText;
        }
      }
    });
  }
})();
