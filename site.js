(() => {
  const track = (name, params = {}) => {
    const payload = { event: name, ...params };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (typeof window.plausible === 'function') window.plausible(name, { props: params });
    document.dispatchEvent(new CustomEvent('cl:analytics', { detail: payload }));
  };
  window.clTrack = track;

  const header = document.querySelector('.site-header');
  if (header) {
    let ticking = false;
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    };
    updateHeader();
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    }, { passive: true });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach((item) => item.classList.add('is-reveal'));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const menuButton = document.querySelector('[data-menu-button]');
  const menu = document.querySelector('[data-menu]');

  if (menuButton && menu) {
    const setOpen = (open) => {
      menu.dataset.open = String(open);
      menuButton.setAttribute('aria-expanded', String(open));
    };

    menuButton.addEventListener('click', () => {
      setOpen(menu.dataset.open !== 'true');
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (menu.dataset.open !== 'true') return;
      if (menu.contains(event.target) || menuButton.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.dataset.open === 'true') {
        setOpen(false);
        menuButton.focus();
      }
    });

    const wide = window.matchMedia('(min-width: 881px)');
    wide.addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }

  const path = location.pathname;
  const onInsights = path.startsWith('/insights/');
  const productDomains = [
    { pattern: 'tenders-sa.org', product: 'Tenders-SA' },
    { pattern: 'aitenderssa.co.za', product: 'AI Tenders SA' },
    { pattern: 'psirasecurity.co.za', product: 'PSiRA Security' }
  ];

  document.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href') || '';
      const external = productDomains.find((item) => href.includes(item.pattern));
      if (external) {
        track('external_product_click', { product: external.product, page: path });
        return;
      }
      if (href.startsWith('/work/') && href !== '/work/') {
        track('product_case_study_opened', { case_study: href, page: path });
        return;
      }
      if (onInsights && href.startsWith('/products/')) {
        track('insight_to_product', { destination: href, page: path });
        return;
      }
      if (onInsights && href.startsWith('/services/')) {
        track('insight_to_service', { destination: href, page: path });
        return;
      }
      if (!onInsights && href.startsWith('/services/')) {
        track('service_selected', { destination: href, page: path });
      }
    });
  });

  document.querySelectorAll('[data-print-report]').forEach((button) => {
    button.addEventListener('click', () => {
      track('research_download', { report: button.dataset.report || document.title });
      window.print();
    });
  });

  document.querySelectorAll('[data-copy-citation]').forEach((button) => {
    button.addEventListener('click', async () => {
      const panel = button.closest('.panel');
      const target = panel?.querySelector('[data-citation]');
      const text = target?.textContent.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = 'Copy citation'; }, 2000);
      } catch {
        button.textContent = 'Select and copy';
      }
    });
  });

  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const requestedIntent = new URLSearchParams(location.search).get('intent');
    const intent = form.elements.intent;
    if (requestedIntent && intent?.querySelector(`option[value="${requestedIntent}"]`)) {
      intent.value = requestedIntent;
    }

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      track('project_enquiry_started', { intent: intent?.value || '' });
    };
    form.addEventListener('focusin', start);
    form.addEventListener('input', start);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach((field) => {
        const error = document.querySelector(`#${field.id}-error`);
        if (!field.checkValidity()) {
          valid = false;
          field.setAttribute('aria-invalid', 'true');
          if (error) {
            error.textContent = field.type === 'checkbox'
              ? 'Consent is required before continuing.'
              : field.validity.typeMismatch
                ? 'Enter a valid email address.'
                : 'Please complete this field.';
          }
        } else {
          field.removeAttribute('aria-invalid');
          if (error) error.textContent = '';
        }
      });
      if (!valid) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      const selected = intent?.value || '';
      if (selected === 'partnership') {
        track('partnership_enquiry_submitted', { intent: selected });
      } else if (selected === 'enterprise-tenders') {
        track('enterprise_enquiry_submitted', { intent: selected });
      } else {
        track('project_enquiry_submitted', { intent: selected });
      }
      const status = form.querySelector('[data-form-status]');
      const button = form.querySelector('button[type="submit"]');
      const setStatus = (message, ok) => {
        if (!status) return;
        status.hidden = false;
        status.textContent = message;
        status.dataset.state = ok ? 'success' : 'error';
        status.focus();
      };

      const payload = Object.fromEntries(new FormData(form).entries());
      payload.consent = Boolean(form.elements.consent?.checked);

      if (button) {
        button.disabled = true;
        button.textContent = 'Sending...';
      }

      try {
        const response = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          if (response.status === 400 && Array.isArray(result.issues)) {
            setStatus('Please check the highlighted fields and try again.', false);
          } else {
            setStatus('We could not send your enquiry. Please email info@customlogic.tech instead.', false);
          }
          return;
        }

        form.reset();
        if (result.emailFailed) {
          setStatus('Your enquiry was saved, but the confirmation email could not be sent. We will still review it, or you can email info@customlogic.tech directly.', false);
        } else {
          setStatus('Thank you. Your enquiry has been sent and we will reply by email.', true);
        }
      } catch {
        setStatus('We could not send your enquiry. Please email info@customlogic.tech instead.', false);
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = 'Send enquiry';
        }
      }
    });
  }
})();
