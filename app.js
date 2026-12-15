(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function withViewTransition(callback) {
    if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(callback);
    } else {
      callback();
    }
  }

  /* ==================== 1. TOAST ==================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* ==================== 2. THÈMES (PASTEL / Y2K / DARK) ==================== */
  const THEMES = [
    { id: 'pastel', icon: '🌸', labelFr: 'Pastel', labelEn: 'Pastel' },
    { id: 'y2k', icon: '💿', labelFr: 'Y2K', labelEn: 'Y2K' },
    { id: 'dark', icon: '🌙', labelFr: 'Rosé Dark', labelEn: 'Rosé Dark' },
  ];
  let themeIdx = 0;
  const savedTheme = localStorage.getItem('ons_theme');
  if (savedTheme) {
    const found = THEMES.findIndex((t) => t.id === savedTheme);
    if (found !== -1) themeIdx = found;
  }

  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(idx) {
    const t = THEMES[idx];
    document.documentElement.setAttribute('data-theme', t.id);
    if (themeIcon) themeIcon.textContent = t.icon;
    const lang = document.documentElement.getAttribute('data-lang') || 'fr';
    if (themeLabel) themeLabel.textContent = lang === 'en' ? t.labelEn : t.labelFr;
    localStorage.setItem('ons_theme', t.id);
  }
  applyTheme(themeIdx);

  themeToggle?.addEventListener('click', () => {
    themeIdx = (themeIdx + 1) % THEMES.length;
    withViewTransition(() => applyTheme(themeIdx));
  });

  /* ==================== 3. TRADUCTION FR / EN ==================== */
  const I18N = {
    fr: {
      skip_content: 'Aller au contenu principal',
      nav_home: 'Accueil',
      nav_profile: 'Profil & Stack',
      nav_projects: 'Projets',
      nav_sql: 'SQL & SI',
      nav_journey: 'Parcours',
      nav_contact: 'Contact',
      hero_status: 'Recherche Stage · Data, Dev & BI',
      hero_eyebrow: 'INFORMATIQUE DE GESTION · BUSINESS COMPUTING',
      hero_cta_projects: 'Découvrir mes projets →',
      hero_cta_cv: '📄 Mon CV',
      hero_cta_contact: '✉ Contact',
      metric_school_label: 'Formation',
      metric_cert_label: 'Certifications',
      metric_target_label: 'Objectif Stage',
      story_kicker: '01 · SCROLL NARRATIF',
      profile_kicker: '02 · À PROPOS & COMPÉTENCES',
      proj_kicker: '03 · PROJETS',
      filter_all: 'Tous',
      filter_uni: 'Projets Universitaires',
      filter_perso: 'Projets Personnels (GitHub)',
      filter_dev: 'Développement',
      filter_eb: 'E-Business & SI',
      btn_details: 'Voir les détails →',
      sql_kicker: '04 · ESPACE DATA, SQL & CODE',
      sql_hint: 'Clique sur une requête :',
      journey_kicker: '05 · PARCOURS & ENGAGEMENTS',
      edu_heading: 'Formation académique',
      cert_heading: 'Certifications & Workshops',
      assoc_heading: 'Expériences associatives',
      contact_kicker: '06 · DISPONIBLE POUR UN STAGE',
      phone_label: 'Téléphone',
      form_name: 'Votre nom / Entreprise',
      form_subject: 'Sujet',
      form_msg: 'Message',
      form_send: 'Envoyer un message ✉',
    },
    en: {
      skip_content: 'Skip to main content',
      nav_home: 'Home',
      nav_profile: 'Profile & Stack',
      nav_projects: 'Projects',
      nav_sql: 'SQL & IS',
      nav_journey: 'Journey',
      nav_contact: 'Contact',
      hero_status: 'Seeking Internship · Data, Dev & BI',
      hero_eyebrow: 'BUSINESS COMPUTING · INFORMATION SYSTEMS',
      hero_cta_projects: 'Explore Projects →',
      hero_cta_cv: '📄 My Resume',
      hero_cta_contact: '✉ Contact',
      metric_school_label: 'Education',
      metric_cert_label: 'Certifications',
      metric_target_label: 'Internship Goal',
      story_kicker: '01 · NARRATIVE SCROLL',
      profile_kicker: '02 · ABOUT & SKILLS',
      proj_kicker: '03 · PROJECTS',
      filter_all: 'All',
      filter_uni: 'University Projects',
      filter_perso: 'Personal Projects (GitHub)',
      filter_dev: 'Development',
      filter_eb: 'E-Business & IS',
      btn_details: 'View details →',
      sql_kicker: '04 · DATA, SQL & CODE LAB',
      sql_hint: 'Click a query:',
      journey_kicker: '05 · BACKGROUND & LEADERSHIP',
      edu_heading: 'Academic Background',
      cert_heading: 'Certifications & Workshops',
      assoc_heading: 'Volunteering & Clubs',
      contact_kicker: '06 · OPEN FOR INTERNSHIP',
      phone_label: 'Phone',
      form_name: 'Your Name / Company',
      form_subject: 'Subject',
      form_msg: 'Message',
      form_send: 'Send Message ✉',
    },
  };

  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  let currentLang = 'fr';

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    applyTheme(themeIdx);
  }

  langToggle?.addEventListener('click', () => {
    const next = currentLang === 'fr' ? 'en' : 'fr';
    withViewTransition(() => applyLang(next));
  });

  /* ==================== 4. BOUTONS MAGNÉTIQUES & CARTES 3D ==================== */
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 7;
        card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==================== 5. SCROLL NARRATIF STICKY ==================== */
  const STORY_DATA = [
    {
      title: '1. Comprendre & Structurer',
      desc: 'Analyser le besoin métier, modéliser les entités (UML / relationnel) et poser des bases SQL propres avant de coder.',
    },
    {
      title: '2. Développer & Automatiser',
      desc: 'Construire des interfaces claires (HTML/CSS/JS), structurer la logique applicative (C/Java/C#) et configurer Odoo (Stock & Facturation).',
    },
    {
      title: '3. Analyser & Décider',
      desc: 'Restituer des indicateurs lisibles, cartographier le parcours client phygital/CRM et communiquer efficacement avec les équipes.',
    },
  ];
  const stickyTitle = document.getElementById('sticky-step-title');
  const stickyDesc = document.getElementById('sticky-step-desc');
  const stickyPills = document.querySelectorAll('.sticky-pill');
  const storySteps = document.querySelectorAll('.story-step');

  if ('IntersectionObserver' in window && storySteps.length) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.getAttribute('data-step') || 0);
          storySteps.forEach((s) => s.classList.remove('is-active-step'));
          entry.target.classList.add('is-active-step');
          stickyPills.forEach((p, i) => p.classList.toggle('is-active', i === idx));
          if (stickyTitle && STORY_DATA[idx]) stickyTitle.textContent = STORY_DATA[idx].title;
          if (stickyDesc && STORY_DATA[idx]) stickyDesc.textContent = STORY_DATA[idx].desc;
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );
    storySteps.forEach((step) => stepObserver.observe(step));
  }

  /* ==================== 6. FILTRES PROJETS & MODALE PROJETS ==================== */
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      const cards = document.querySelectorAll('.project-card');
      withViewTransition(() => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const scope = card.getAttribute('data-scope');
          const match = filter === 'all' || cat === filter || scope === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  });

  const CASE_STUDIES = {
    sarons: {
      filename: 'etude_sarons_chatbot.md',
      tag: 'Web & IA · 2026',
      title: 'SarOns — Assistant IA & Chatbot Web',
      summary:
        'Projet réalisé en binôme avec Sarra Arbaoui (2ᵉ année Licence Informatique de Gestion à l’ESSECT, encadré par Mme Asma Ben Ammar) : un assistant IA généraliste accessible directement dans le navigateur.',
      process:
        'Définition des cas d’usage conversationnels, maquettage d’une interface épurée, puis implémentation de la logique d’échange en JavaScript sans dépendance lourde.',
      choices:
        'Exécution 100 % côté navigateur en HTML5, CSS3 et JavaScript vanilla pour garantir une réactivité immédiate, une accessibilité clavier complète et un déploiement léger.',
      results:
        'Interface conversationnelle fluide et responsive validée lors de la soutenance universitaire (support complet de 35 slides) avec une prise en main instantanée.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UX Conversationnelle', 'Travail en binôme'],
    },
    mytek: {
      filename: 'etude_mytek_phygital.md',
      tag: 'E-Business & Marketing Digital · 2026',
      title: 'Écosystème phygital de Mytek',
      summary:
        'Étude de terrain universitaire analysant comment Mytek articule son site e-commerce (mytek.tn) et ses magasins physiques pour fluidifier le parcours client.',
      process:
        'Visite professionnelle sur site, préparation de guides d’entretien, échanges directs avec des responsables métiers et collecte d’observations terrain.',
      choices:
        'Modélisation des points de contact selon deux axes (digital → physique et physique → digital) afin d’identifier les frictions et les leviers de conversion.',
      results:
        'Cartographie complète de l’écosystème phygital et formulation de recommandations concrètes pour renforcer la continuité omnicanale.',
      stack: ['E-Business', 'Parcours Client', 'Entretiens Terrain', 'Analyse SI & CRM'],
    },
    atelier: {
      filename: 'etude_atelier_c.md',
      tag: 'Langage C & ASD 2 · 2025',
      title: 'Gestion des tâches d’un atelier (Langage C)',
      summary:
        'Application console structurée développée en 1ʳᵉ année d’Informatique de Gestion (ASD 2, avec Sarra Arbaoui, professeures Mme Meriem El Fidha & Mme Raouia Ayachi).',
      process:
        'Analyse des opérations quotidiennes d’un atelier, conception des structures de données, écriture des fonctions CRUD et tests unitaires en console.',
      choices:
        'Utilisation de listes chaînées et de structures modulaires en C pour gérer dynamiquement l’ajout, le tri par priorité et la mise à jour des tâches en mémoire.',
      results:
        'Application fiable, modulaire et documentée permettant de suivre l’avancement de la production sans perte de données ni erreur mémoire.',
      stack: ['Langage C', 'Listes chaînées', 'Algorithmique (ASD 2)', 'Architecture modulaire'],
    },
  };

  const projectModal = document.getElementById('project-modal');
  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = CASE_STUDIES[btn.getAttribute('data-project')];
      if (!data || !projectModal) return;
      document.getElementById('modal-filename').textContent = data.filename;
      document.getElementById('modal-tag').textContent = data.tag;
      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-summary').textContent = data.summary;
      document.getElementById('modal-process').textContent = data.process;
      document.getElementById('modal-choices').textContent = data.choices;
      document.getElementById('modal-results').textContent = data.results;
      const stackEl = document.getElementById('modal-stack');
      stackEl.innerHTML = data.stack.map((item) => `<span class="tag">${item}</span>`).join('');
      projectModal.showModal();
    });
  });

  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', () => projectModal?.close());
  });
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.close();
  });

  /* ==================== 7. EXPLORATEUR SQL ==================== */
  const SQL_QUERIES = {
    profil: {
      meta: '4 lignes retournées · 0.002s',
      cols: ['attribut', 'valeur'],
      rows: [
        ['Nom complet', 'Ons Ben Ameur'],
        ['Formation', 'Étudiante en 2ᵉ année Informatique de gestion (ESSECT Tunis)'],
        ['Objectif', 'Stage Informatique de gestion / Data / Dev / BI'],
        ['Localisation', 'Aïn Zaghouan, Tunisie'],
      ],
    },
    bdd: {
      meta: '4 lignes retournées · 0.003s',
      cols: ['pole', 'competence'],
      rows: [
        ['Data & BDD', 'SQL, Bases de données relationnelles'],
        ['Systèmes d’Info', 'UML, Odoo (ERP : Stock & Facturation)'],
        ['Développement', 'Java, C, C#, JavaScript, HTML5, CSS3'],
        ['Outils & Création', 'Git, GitHub, Canva, VN, CapCut'],
      ],
    },
    certifs: {
      meta: '6 lignes retournées · 0.002s',
      cols: ['titre', 'annee'],
      rows: [
        ['Hedera Business Foundation (HBF)', '30 Nov. 2026'],
        ['Hedera Certified Developer Associate (HCDA)', '25 Nov. 2026'],
        ['Hedera Certified Foundation (HCF)', '20 Nov. 2026'],
        ['Design graphique & Montage vidéo (Canva, VN, CapCut)', 'Oct–Nov 2026'],
        ['Odoo (ERP) — Workshop pratique de 3 jours', 'Été 2026'],
        ['Git et GitHub — Formation certifiante', '2025'],
      ],
    },
    erp: {
      meta: '3 lignes retournées · 0.002s',
      cols: ['module', 'usage'],
      rows: [
        ['Stock / Inventaire', 'Suivi des entrées, sorties et disponibilité produits'],
        ['Facturation', 'Émission de factures et suivi des règlements'],
        ['Vision SI', 'Compréhension globale des flux de gestion en entreprise'],
      ],
    },
  };

  const sqlTable = document.getElementById('sql-table');
  const sqlMeta = document.getElementById('sql-meta');
  function renderSql(key) {
    const q = SQL_QUERIES[key];
    if (!q || !sqlTable) return;
    sqlTable.querySelector('thead').innerHTML = `<tr>${q.cols.map((c) => `<th>${c}</th>`).join('')}</tr>`;
    sqlTable.querySelector('tbody').innerHTML = q.rows
      .map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
      .join('');
    if (sqlMeta) sqlMeta.textContent = q.meta;
  }
  renderSql('profil');

  document.querySelectorAll('.sql-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sql-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderSql(btn.getAttribute('data-query'));
    });
  });

  /* ==================== 8. DÉPÔTS GITHUB PUBLICS (SECTION + PROJETS PERSONNELS) ==================== */
  const ghList = document.getElementById('gh-list');
  const ghStatus = document.getElementById('gh-status');
  const projectsGrid = document.getElementById('projects-grid');

  if (ghList) {
    fetch('https://api.github.com/users/onsbenameur23-dotcom/repos?sort=updated&per_page=6')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status))))
      .then((repos) => {
        if (!Array.isArray(repos) || !repos.length) {
          ghList.innerHTML = '<p class="gh-state">Aucun dépôt public affiché pour le moment.</p>';
          return;
        }
        if (ghStatus) ghStatus.textContent = `${repos.length} dépôts publics`;
        ghList.innerHTML = repos
          .map(
            (r) => `
          <a class="gh-repo" href="${r.html_url}" target="_blank" rel="noopener noreferrer">
            <strong>${r.name}</strong>
            <span>${r.description || 'Projet universitaire ou personnel'}</span>
            <em>${r.language || 'Code'} · ★ ${r.stargazers_count}</em>
          </a>`
          )
          .join('');

        if (projectsGrid) {
          const personalCards = repos
            .map(
              (r) => `
            <article class="os-card project-card tilt-card" data-category="dev" data-scope="perso">
              <div class="card-bar">
                <span class="mini-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="card-filename">GitHub · ${r.language || 'Code'}</span>
              </div>
              <div class="card-body">
                <div class="project-badge-row">
                  <span class="pill-tag rose">Projet personnel</span>
                  <span class="pill-tag">★ ${r.stargazers_count}</span>
                </div>
                <h3>${r.name}</h3>
                <p>${r.description || 'Dépôt public GitHub — développement et expérimentation technique.'}</p>
                <a class="card-link-btn" href="${r.html_url}" target="_blank" rel="noopener noreferrer">
                  Voir sur GitHub ↗
                </a>
              </div>
            </article>`
            )
            .join('');
          projectsGrid.insertAdjacentHTML('beforeend', personalCards);
        }
      })
      .catch(() => {
        if (ghStatus) ghStatus.textContent = 'github.com/onsbenameur23-dotcom';
        ghList.innerHTML =
          '<a class="gh-repo" href="https://github.com/onsbenameur23-dotcom" target="_blank" rel="noopener noreferrer"><strong>Voir mon profil GitHub ↗</strong><span>Accéder directement aux dépôts d’Ons Ben Ameur</span><em>github.com/onsbenameur23-dotcom</em></a>';
      });
  }

  /* ==================== 9. MODALE CV, COPIE & CONTACT ==================== */
  const cvModal = document.getElementById('cv-modal');
  document.getElementById('hero-cv')?.addEventListener('click', () => cvModal?.showModal());
  document.querySelectorAll('.close-cv').forEach((b) => b.addEventListener('click', () => cvModal?.close()));
  cvModal?.addEventListener('click', (e) => {
    if (e.target === cvModal) cvModal.close();
  });

  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copié : ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name')?.value.trim() || '';
    const subject = document.getElementById('c-subject')?.value.trim() || 'Contact Portfolio';
    const msg = document.getElementById('c-msg')?.value.trim() || '';
    const mailto = `mailto:onsbenameur23@gmail.com?subject=${encodeURIComponent(
      `[${name}] ${subject}`
    )}&body=${encodeURIComponent(msg)}`;
    window.location.href = mailto;
    showToast('Ouverture de votre messagerie…');
  });

  /* ==================== 10. HORLOGE TUNIS & PROGRESS FALLBACK ==================== */
  const clockEl = document.getElementById('tunis-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date().toLocaleTimeString('fr-FR', {
        timeZone: 'Africa/Tunis',
        hour: '2-digit',
        minute: '2-digit',
      });
      clockEl.textContent = `Tunis · ${now}`;
    } catch {
      clockEl.textContent = 'Tunis';
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: entry)')) {
    const updateScrollVar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
    };
    window.addEventListener('scroll', updateScrollVar, { passive: true });
    updateScrollVar();
  }
})();
