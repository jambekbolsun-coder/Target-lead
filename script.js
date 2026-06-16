/* ============================================================
   LEADCRAFT — PREMIUM SCRIPT.JS
   ============================================================ */

'use strict';

/* ---- 1. PARTICLE CANVAS ---- */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '#a855f7' : '#38bdf8';
  }
  Particle.prototype.update = function() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0) this.x = W; if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H; if (this.y > H) this.y = 0;
  };
  Particle.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#a855f7';
          ctx.globalAlpha = (1 - dist / 120) * 0.12;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animId = requestAnimationFrame(loop);
  }

  function init() {
    resize();
    const count = Math.min(80, Math.floor(W / 16));
    particles = Array.from({ length: count }, () => new Particle());
    cancelAnimationFrame(animId);
    loop();
  }

  window.addEventListener('resize', init);
  init();
})();


/* ---- 2. HEADER SCROLL ---- */
(function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ---- 3. ACTIVE NAV LINK ---- */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav__link');
  if (!links.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav__link[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => obs.observe(s));
})();


/* ---- 4. BURGER / MOBILE NAV ---- */
(function initBurger() {
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileOverlay');
  const links = document.querySelectorAll('.mobile-nav__link');
  if (!burger || !mobileNav) return;

  function open() {
    burger.classList.add('open');
    mobileNav.classList.add('open');
    mobileNav.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    burger.setAttribute('aria-expanded', 'true');
  }
  function close() {
    burger.classList.remove('open');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    burger.setAttribute('aria-expanded', 'false');
  }
  function toggle() { mobileNav.classList.contains('open') ? close() : open(); }

  burger.addEventListener('click', toggle);
  if (overlay) overlay.addEventListener('click', close);
  links.forEach(l => l.addEventListener('click', () => {
    close();
    const href = l.getAttribute('href');
    if (href && href.startsWith('#')) {
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Burger animation
  const style = document.createElement('style');
  style.textContent = `.burger.open .burger__line:nth-child(1){transform:translateY(6.5px) rotate(45deg)}.burger.open .burger__line:nth-child(2){opacity:0;transform:scaleX(0)}.burger.open .burger__line:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}`;
  document.head.appendChild(style);
})();


/* ---- 5. SMOOTH SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ---- 6. REVEAL ANIMATIONS ---- */
(function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-right');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
})();


/* ---- 7. COUNTER ANIMATION ---- */
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1800;
      const start = performance.now();
      function tick(now) {
        const pct = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - pct, 3);
        el.textContent = Math.round(eased * target);
        if (pct < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
})();


/* ---- 8. SERVICE MODALS ---- */
(function initModals() {
  const backdrop = document.getElementById('modalBackdrop');
  let currentModal = null;

  function openModal(id) {
    const modal = document.getElementById('modal-' + id);
    if (!modal || !backdrop) return;
    closeModal();
    backdrop.classList.add('active');
    modal.classList.add('active');
    currentModal = modal;
    document.body.style.overflow = 'hidden';
  }

  window.closeModal = function() {
    if (backdrop) backdrop.classList.remove('active');
    if (currentModal) { currentModal.classList.remove('active'); currentModal = null; }
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openModal(btn.dataset.modal);
    });
  });

  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  document.querySelectorAll('.modal__cta').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();


/* ---- 9. FAQ ACCORDION ---- */
(function initFAQ() {
  const items = document.querySelectorAll('.faq__item');
  items.forEach(item => {
    const btn = item.querySelector('.faq__q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => { i.classList.remove('open'); i.querySelector('.faq__q')?.setAttribute('aria-expanded', 'false'); });
      if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
})();


/* ---- 10. CONTACT FORM ---- */
(function initForm() {
  const whatsappPhone = '996508148962';
  const forms = Array.from(document.querySelectorAll('form'));
  if (!forms.length) return;

  function getFieldLabel(form, control) {
    if (!control.name) return 'Поле';
    const id = control.id;
    if (id) {
      const label = form.querySelector(`label[for="${id}"]`);
      if (label) return label.textContent.trim();
    }
    const name = control.name.replace(/[-_]/g, ' ');
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  function clearFormError(form) {
    form.querySelectorAll('.form__error').forEach(el => el.remove());
    form.querySelectorAll('.form__input.error, .form__select.error, textarea.error').forEach(el => {
      el.classList.remove('error');
      el.style.borderColor = '';
      el.style.boxShadow = '';
    });
  }

  function showFormError(form, message, invalidFields = []) {
    clearFormError(form);
    const error = document.createElement('div');
    error.className = 'form__error';
    error.textContent = message;
    form.prepend(error);
    invalidFields.forEach(field => {
      field.classList.add('error');
      field.style.borderColor = '#ef4444';
      field.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.18)';
      field.addEventListener('input', () => {
        field.classList.remove('error');
        field.style.borderColor = '';
        field.style.boxShadow = '';
      }, { once: true });
    });
  }

  function normalizeValue(value) {
    return String(value || '').trim();
  }

  function collectFormData(form) {
    const controls = Array.from(form.elements).filter(control => {
      if (!control.name || control.disabled) return false;
      if (['button', 'submit', 'reset', 'fieldset'].includes(control.type)) return false;
      return true;
    });

    const grouped = {};
    controls.forEach(control => {
      const name = control.name;
      const label = getFieldLabel(form, control);
      const type = (control.type || '').toLowerCase();

      if (type === 'checkbox') {
        if (!grouped[name]) grouped[name] = { label, values: [] };
        if (control.checked) grouped[name].values.push(control.value || 'Да');
        return;
      }

      if (type === 'radio') {
        if (!grouped[name]) grouped[name] = { label, values: [] };
        if (control.checked) grouped[name].values.push(control.value || getFieldLabel(form, control));
        return;
      }

      if (control.tagName.toLowerCase() === 'select') {
        const selected = Array.from(control.selectedOptions).map(opt => opt.text.trim()).filter(Boolean);
        grouped[name] = { label, values: selected.length ? selected : [control.value.trim()] };
        return;
      }

      grouped[name] = { label, values: [normalizeValue(control.value)] };
    });

    return Object.keys(grouped).map(key => {
      const item = grouped[key];
      const value = item.values.filter(v => v !== '').join(', ');
      return {
        name: key,
        label: item.label,
        value: value || 'Не указано'
      };
    });
  }

  function validateForm(form) {
    const invalidFields = [];
    const requiredControls = Array.from(form.querySelectorAll('[required]')).filter(control => {
      if (control.disabled) return false;
      if (control.type === 'checkbox' || control.type === 'radio') return true;
      return true;
    });

    const checkedGroups = new Set();
    requiredControls.forEach(control => {
      const type = (control.type || '').toLowerCase();
      if (type === 'checkbox' || type === 'radio') {
        const groupName = control.name;
        if (checkedGroups.has(groupName)) return;
        const groupControls = Array.from(form.querySelectorAll(`[name="${groupName}"]`));
        const hasChecked = groupControls.some(item => item.checked);
        if (!hasChecked) {
          groupControls.forEach(item => invalidFields.push(item));
          checkedGroups.add(groupName);
        }
        return;
      }
      if (!normalizeValue(control.value)) invalidFields.push(control);
    });

    return invalidFields;
  }

  function buildWhatsAppMessage(form) {
    const data = collectFormData(form);
    const lines = [
      'Здравствуйте!',
      '',
      'Новая заявка с сайта.',
      ''
    ];

    data.forEach(field => {
      lines.push(`${field.label}: ${field.value}`);
    });

    const date = new Date();
    const formattedDate = date.toLocaleString('ru-RU', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });
    lines.push('', `Дата отправки: ${formattedDate}`);
    return lines.join('\n');
  }

  function submitFormToWhatsApp(form) {
    clearFormError(form);
    const invalidFields = validateForm(form);
    if (invalidFields.length) {
      showFormError(form, 'Пожалуйста, заполните обязательные поля.', invalidFields);
      invalidFields[0]?.focus();
      return;
    }

    const message = buildWhatsAppMessage(form);
    const url = `https://wa.me/${whatsappPhone}?text=` + encodeURIComponent(message);
    window.location.href = url;
  }

  forms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      submitFormToWhatsApp(form);
    });
  });
})();


/* ---- 11. FLOATING ASSISTANT ---- */
(function initAssistant() {
  const btn = document.getElementById('assistantBtn');
  const panel = document.getElementById('assistantPanel');
  const closeBtn = document.getElementById('assistantClose');
  const bubble = document.getElementById('assistantBubble');
  const answerEl = document.getElementById('assistantAnswer');
  if (!btn || !panel) return;

  const answers = {
    target: '🎯 Таргет — это когда мы показываем рекламу именно тем людям, которым интересен ваш товар. Например, рекламу спортзала — только людям, которые хотят похудеть.',
    crm: '🗄️ CRM — это программа, которая помогает не терять клиентов. Все заявки, звонки и сообщения хранятся в одном месте. Как записная книжка, только умная.',
    ai: '🤖 ИИ-менеджер — это виртуальный сотрудник, который отвечает клиентам 24/7. Пока вы спите — он работает и отвечает на вопросы.',
    automation: '⚡ Автоматизация — это когда рутинные задачи выполняются сами. Например, клиент написал в Instagram — и ему сразу отправился прайс. Без вашего участия.',
    package: '📦 Если вы только начинаете — возьмите START (18 000 сом). Хотите больше заявок — BUSINESS PLUS (45 000 сом). Нужна полная система — VIP SYSTEM (120 000 сом).',
    result: '📈 Первые заявки приходят через 3–7 дней после запуска рекламы. Стабильный поток формируется через 2–4 недели.',
    price: '💰 Стоимость зависит от задач бизнеса. Есть готовые пакеты от 18 000 сом, а также индивидуальные решения под ваш бюджет и цели.',

lead: '🔥 Мы приводим клиентов через Instagram, Facebook и другие площадки. Реклама показывается именно вашей целевой аудитории, а не всем подряд.',

bot: '💬 Чат-бот отвечает клиентам автоматически, принимает заявки, отправляет прайсы, записывает на консультацию и работает 24/7.',

sales: '🛒 Для роста продаж важно не только запускать рекламу, но и правильно обрабатывать заявки. Мы строим систему, которая помогает доводить клиентов до покупки.',

instagram: '📱 Продвижение в Instagram помогает привлекать новых клиентов, повышать узнаваемость бренда и увеличивать продажи через контент и рекламу.',

ads: '📢 Реклама запускается после анализа бизнеса, конкурентов и аудитории. Затем создаются креативы, настраивается реклама и начинается привлечение клиентов.',

audit: '🔍 Аудит помогает найти слабые места в рекламе, Instagram, продажах и работе с клиентами. После анализа мы даём конкретный план улучшений.',

cases: '🏆 У нас есть реальные кейсы с ростом заявок, продаж и автоматизацией бизнеса. Мы показываем результаты на цифрах, а не на словах.',

time: '⏳ Обычно запуск занимает от 2 до 5 дней в зависимости от сложности проекта и готовности материалов.',

support: '🛠️ После запуска мы не исчезаем. Вы получаете поддержку, сопровождение и помощь в развитии системы.',

consultation: '📞 Бесплатная консультация поможет понять, какие инструменты подойдут именно вашему бизнесу и сколько клиентов можно привлечь.',

website: '🌐 Сайт помогает получать больше заявок и повышает доверие клиентов. Но для некоторых ниш достаточно чат-бота и Instagram.',

clients: '👥 Клиенты приходят из рекламы, социальных сетей, рекомендаций и поисковых систем. Мы помогаем выстроить стабильный поток заявок.',

competitors: '⚔️ Чтобы обойти конкурентов, важно быстро отвечать клиентам, грамотно запускать рекламу и использовать автоматизацию.',

roi: '📊 Окупаемость зависит от ниши, предложения и бюджета. Наша задача — сделать так, чтобы реклама приносила больше прибыли, чем затрат.',

setup: '🚀 В настройку входит анализ бизнеса, создание рекламной стратегии, настройка рекламы, CRM, чат-ботов и автоматизации.',

funnel: '🎯 Воронка продаж — это путь клиента от первого знакомства с вашей компанией до покупки. Мы строим её так, чтобы не терять заявки.',

integration: '🔗 Мы можем объединить Instagram, WhatsApp, Telegram, CRM, чат-ботов и другие сервисы в одну систему.',

whyus: '⭐ Мы не просто запускаем рекламу. Мы создаём систему привлечения и обработки клиентов, которая помогает бизнесу расти.',

guarantee: '✅ Мы гарантируем качественную настройку и прозрачную работу. Каждый проект сопровождается аналитикой и отчётностью.'
  };

  // const hints = ['Ищете услуги? 🎯', 'Что такое таргет? 💡', 'Выбрать пакет? 📦', 'Как работает ИИ? 🤖'];
  let hintIdx = 0, hintTimer;

  function showHint() {
    if (panel.classList.contains('open')) return;
    bubble.textContent = hints[hintIdx % hints.length];
    bubble.classList.add('show');
    hintIdx++;
    setTimeout(() => bubble.classList.remove('show'), 3500);
    hintTimer = setTimeout(showHint, 8000);
  }

  setTimeout(showHint, 3000);

  btn.addEventListener('click', () => {
    bubble.classList.remove('show');
    clearTimeout(hintTimer);
    const isOpen = panel.classList.contains('open');
    panel.classList.toggle('open', !isOpen);
  });

  if (closeBtn) closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
    setTimeout(showHint, 6000);
  });

  document.querySelectorAll('.assistant__topic').forEach(t => {
    t.addEventListener('click', () => {
      const key = t.dataset.topic;
      if (answerEl && answers[key]) {
        answerEl.textContent = answers[key];
        answerEl.classList.add('show');
        answerEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();


/* ---- 12. WHATSAPP WIDGET ---- */
(function initWA() {
  const waBtn = document.getElementById('waBtn');
  const waPanel = document.getElementById('waPanel');
  const waClose = document.getElementById('waPanelClose');
  if (!waBtn || !waPanel) return;

  waBtn.addEventListener('click', () => {
    const hidden = waPanel.hidden;
    waPanel.hidden = !hidden;
  });
  if (waClose) waClose.addEventListener('click', () => { waPanel.hidden = true; });
})();


/* ---- 13. AI CHAT ---- */
(function initAIChat() {
  const chatBtn = document.getElementById('aiChatBtn');
  const chatPanel = document.getElementById('aiChatPanel');
  const closeBtn = document.getElementById('aiChatClose');
  const messages = document.getElementById('aiChatMessages');
  if (!chatBtn || !chatPanel) return;

  chatBtn.addEventListener('click', () => {
    const hidden = chatPanel.hidden;
    chatPanel.hidden = !hidden;
  });
  if (closeBtn) closeBtn.addEventListener('click', () => { chatPanel.hidden = true; });

  document.querySelectorAll('.ai-chat__q').forEach(q => {
    q.addEventListener('click', () => {
      const answer = q.dataset.a;
      const userMsg = document.createElement('div');
      userMsg.className = 'ai-chat__msg ai-chat__msg--user';
      userMsg.textContent = q.textContent.trim();

      const botMsg = document.createElement('div');
      botMsg.className = 'ai-chat__msg ai-chat__msg--bot';
      botMsg.textContent = '...';

      if (messages) {
        messages.appendChild(userMsg);
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;

        setTimeout(() => {
          botMsg.textContent = answer;
          messages.scrollTop = messages.scrollHeight;
        }, 600);
      }
    });
  });
})();


/* ---- 14. CARD TILT EFFECT ---- */
(function initTilt() {
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ---- 15. PARALLAX ---- */
(function initParallax() {
  const heroBg = document.querySelector('.hero__bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });
})();


/* ---- 16. LAZY LOADING ---- */
(function initLazyLoad() {
  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.src = e.target.dataset.src;
        obs.unobserve(e.target);
      }
    });
  });
  imgs.forEach(img => obs.observe(img));
})();


/* ---- 17. CHART BARS ANIMATION ---- */
(function initChartBars() {
  const bars = document.querySelectorAll('.dash__bar-fill');
  if (!bars.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const parent = e.target.parentElement;
        const h = getComputedStyle(parent).getPropertyValue('--h').trim();
        e.target.style.height = h;
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  // Initially set bars to 0
  bars.forEach(b => {
    b.style.height = '0%';
    obs.observe(b);
  });
})();


/* ---- 18. PIPE STAGES ANIMATION ---- */
(function initPipeAnim() {
  const stages = document.querySelectorAll('.dash__pipe-stage');
  stages.forEach(s => {
    const targetW = getComputedStyle(s).getPropertyValue('--w').trim();
    s.style.width = '20px';
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => { s.style.width = targetW; }, 200);
          obs.unobserve(s);
        }
      });
    }, { threshold: 0.5 });
    obs.observe(s);
  });
})();


/* ---- 19. CURSOR GLOW (DESKTOP) ---- */
(function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const glow = document.createElement('div');
  glow.id = 'cursorGlow';
  const style = document.createElement('style');
  style.textContent = '#cursorGlow{position:fixed;width:300px;height:300px;border-radius:50%;pointer-events:none;z-index:0;background:radial-gradient(circle,rgba(168,85,247,0.06) 0%,transparent 70%);transform:translate(-50%,-50%);transition:opacity 0.3s ease;}';
  document.head.appendChild(style);
  document.body.appendChild(glow);
  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
})();


/* ---- 20. NEON BORDER PULSE ON HOVER (cards) ---- */
(function initNeonHover() {
  const featured = document.querySelectorAll('.pkg-card--featured, .pkg-card--vip, .srv-card--premium, .srv-card--ai');
  featured.forEach(c => {
    c.addEventListener('mouseenter', () => {
      c.style.boxShadow = 'var(--shadow-card), 0 0 30px rgba(168,85,247,0.4), 0 0 80px rgba(168,85,247,0.1)';
    });
    c.addEventListener('mouseleave', () => {
      c.style.boxShadow = '';
    });
  });
})();


/* ---- 21. PAGE LOAD ANIMATION ---- */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

