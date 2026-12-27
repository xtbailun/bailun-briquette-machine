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

  // Quick-select buttons for quote form
  const rfqModel = document.getElementById('rfqModel');
  const rfqPower = document.getElementById('rfqPower');
  const rfqPressing = document.getElementById('rfqPressing');
  const quoteSection = document.getElementById('quote');

  document.querySelectorAll('.select-model-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (rfqModel && btn.dataset.model) {
        rfqModel.value = btn.dataset.model;
        highlightModel(btn.dataset.model);
      }
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.select-power-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (rfqPower && btn.dataset.power) {
        rfqPower.value = btn.dataset.power;
      }
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.select-hydraulic-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (rfqPressing) {
        rfqPressing.value = 'Hydraulic System (Custom Upgrade)';
      }
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Quote form validation & automatic FormSubmit email delivery
  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const rfqSubmitBtn = document.getElementById('rfqSubmitBtn');

  if (quoteForm && formFeedback) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('rfqName').value.trim();
      const email = document.getElementById('rfqEmail').value.trim();
      const model = rfqModel ? rfqModel.value : 'BLM-350';
      const power = rfqPower ? rfqPower.value : 'Electric Motor';
      const pressing = rfqPressing ? rfqPressing.value : 'Standard Mechanical Pressure';
      const shape = document.getElementById('rfqShape').value;
      const material = document.getElementById('rfqMaterial').value.trim() || 'Coal / Charcoal fines';
      const notes = document.getElementById('rfqNotes').value.trim();

      if (!name || !email || !email.includes('@')) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = 'Please enter your name and a valid work email address.';
        return;
      }

      const subject = `Briquette Machine Quote Inquiry - ${model} (${pressing})`;
      const inquiryText =
        `Hello George, I would like to request a quote from Xingtai Bailun Machinery Manufacturing Co., Ltd.:\n\n` +
        `- Model: ${model}\n` +
        `- Power Source: ${power}\n` +
        `- Pressing System: ${pressing}\n` +
        `- Briquette Shape: ${shape}\n` +
        `- Raw Material: ${material}\n` +
        `- Name: ${name}\n` +
        `- Reply Email: ${email}\n` +
        (notes ? `- Notes / Destination Port: ${notes}\n` : '') +
        `\nThank you.`;
      const mailtoHref = `mailto:George@xtbailun.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryText)}`;
      const waHref = `https://wa.me/8615003198857?text=${encodeURIComponent(inquiryText)}`;

      if (rfqSubmitBtn) {
        rfqSubmitBtn.disabled = true;
        rfqSubmitBtn.textContent = 'Sending Inquiry...';
      }

      try {
        const res = await fetch('https://formsubmit.co/ajax/George@xtbailun.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            _subject: subject,
            _template: 'table',
            Model: model,
            'Power Source': power,
            'Pressing System': pressing,
            'Briquette Shape': shape,
            'Raw Material': material,
            Name: name,
            Email: email,
            'Project Notes & Destination Port': notes || 'Not specified',
          }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback';
        formFeedback.innerHTML =
          `<strong>Inquiry Sent Successfully!</strong><br />` +
          `Thank you, <strong>${name}</strong>. Your request for <strong>${model}</strong> (${power} &middot; ${pressing}) has been delivered to <strong>George@xtbailun.com</strong>.<br />` +
          `<a class="feedback-whatsapp" href="${waHref}" target="_blank" rel="noopener noreferrer">Need a faster reply? Message us on WhatsApp (+86 150 0319 8857) &rarr;</a>`;
        document.getElementById('rfqNotes').value = '';
      } catch (err) {
        // Graceful fallback if offline or blocked by local preview sandbox
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback';
        formFeedback.innerHTML =
          `<strong>Inquiry Ready for ${name}</strong><br />` +
          `Configuration: <strong>${model}</strong> (${power} &middot; ${pressing}) &middot; Shape: ${shape} &middot; Material: ${material}.<br />` +
          `<a class="feedback-mailto" href="${mailtoHref}">Send via Email (George@xtbailun.com) &rarr;</a>` +
          `<a class="feedback-whatsapp" href="${waHref}" target="_blank" rel="noopener noreferrer">Send via WhatsApp (+86 150 0319 8857) &rarr;</a>`;
      } finally {
        if (rfqSubmitBtn) {
          rfqSubmitBtn.disabled = false;
          rfqSubmitBtn.textContent = 'Send Inquiry Now';
        }
      }
    });
  }
})();
