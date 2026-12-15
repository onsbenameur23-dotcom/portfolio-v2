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
    toastEl.textContent = tr(msg);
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

  /* Clés data-i18n complémentaires (EN) */
  Object.assign(I18N.en, {"hero_lead": "Second-year <strong>business computing</strong> student at <strong>ESSECT</strong>, passionate about <strong>data analysis</strong>, <strong>Business Intelligence</strong>, <strong>information systems</strong> and <strong>development</strong>.", "gaze_default": "Move your cursor or click a pole around Ons: her gaze follows you!", "story_title": "From raw data <span class=\"script-accent\">to decision</span>", "sticky_eyebrow": "SEI PROFILE &amp; METHODOLOGY", "profile_title": "Dual profile <span class=\"script-accent\">Tech &amp; Business</span>", "about_subtitle": "Who am I?", "about_p1": "Second-year student in the <strong>Bachelor's in Business Computing (Informatique de gestion)</strong> at the Higher School of Economic and Commercial Sciences of Tunis (<strong>ESSECT</strong>), I combine a solid technical foundation (programming, SQL, UML modeling) with a clear vision of information systems and management.", "about_p2": "Interested in <strong>data analysis</strong>, <strong>Business Intelligence</strong> and emerging technologies, I am looking for an internship to put my skills into practice and contribute to real projects.", "skill_prog": "Programming &amp; Web Development", "skill_db": "Databases &amp; Systems", "tag_rdb": "Relational databases", "tag_si": "Information systems", "skill_erp": "Tools, ERP &amp; Digital Creation", "lang_heading": "Languages", "lang_ar": "Arabic", "lang_fr": "French", "lang_en": "English", "lang_tr": "Turkish", "soft_heading": "Analysis &amp; Soft Skills", "s_analysis": "Analysis &amp; Problem Solving", "s_comm": "Communication", "s_team": "Teamwork", "s_org": "Organization", "s_lead": "Leadership", "s_init": "Taking initiative", "s_auto": "Autonomy", "s_cur": "Curiosity &amp; Creativity", "proj_title": "Projects <span class=\"script-accent\">University &amp; Personal</span>", "p2_title": "SarOns — AI Assistant &amp; Web Chatbot", "p2_desc": "Design of a responsive conversational web assistant running directly in the browser (with Sarra Arbaoui, supervised by Ms. Asma Ben Ammar).", "p1_title": "Mytek's phygital ecosystem", "p1_desc": "Analysis of the customer journey and the synergy between the mytek.tn e-commerce site and the physical stores.", "p3_title": "Workshop task management", "p3_desc": "C console application built in ASD 2 (with Sarra Arbaoui) to plan, sort and track the tasks of a workshop.", "sql_title": "Explorer <span class=\"script-accent\">SQL &amp; GitHub</span>", "journey_title": "Education, <span class=\"script-accent\">Certifications &amp; Fieldwork</span>", "contact_desc": "Looking for an internship in <strong>Data Analysis, Business Intelligence, Business Computing or Digital Transformation</strong>. Let's talk!"});

  /* Traduction automatique des textes, attributs et libellés non balisés (FR -> EN) */
  const EN_TEXT = {"Ons Ben Ameur — Portfolio | Data Analyst, BI & Informatique de Gestion": "Ons Ben Ameur — Portfolio | Data Analyst, BI & Business Computing", "BDD · Requêtes · BI": "DB · Queries · BI", "📐 SI · UML · BA": "📐 IS · UML · BA", "Analyse & Processus": "Analysis & Processes", "🚀 Projets": "🚀 Projects", "🎓 Certifs & Clubs": "🎓 Certs & Clubs", "Hedera · InfoLab · CRT": "Hedera · InfoLab · TRC", "ESSECT Tunis · L2": "ESSECT Tunis · Year 2", "Aïn Zaghouan, Tunisie": "Aïn Zaghouan, Tunisia", "📍 Aïn Zaghouan, Tunisie": "📍 Aïn Zaghouan, Tunisia", "🎓 Bac Maths — Mention Assez Bien": "🎓 Math Baccalaureate — Honors (Assez Bien)", "Haut gauche · g-0-0": "Top left · g-0-0", "Haut · g-1-0": "Top · g-1-0", "Haut droite · g-2-0": "Top right · g-2-0", "Gauche · g-0-1": "Left · g-0-1", "Centre · g-1-1": "Center · g-1-1", "Droite · g-2-1": "Right · g-2-1", "Bas gauche · g-0-2": "Bottom left · g-0-2", "Bas · g-1-2": "Bottom · g-1-2", "Bas droite · g-2-2": "Bottom right · g-2-2", "1. Comprendre & Structurer": "1. Understand & Structure", "2. Développer & Automatiser": "2. Build & Automate", "3. Analyser & Décider": "3. Analyze & Decide", "Analyser le besoin métier, modéliser les entités (UML / relationnel) et poser des bases SQL propres avant de coder.": "Analyze the business need, model the entities (UML / relational) and lay clean SQL foundations before coding.", "Construire des interfaces claires (HTML/CSS/JS), structurer la logique applicative (C/Java/C#) et configurer Odoo (Stock & Facturation).": "Build clear interfaces (HTML/CSS/JS), structure the application logic (C/Java/C#) and configure Odoo (Inventory & Invoicing).", "Restituer des indicateurs lisibles, cartographier le parcours client phygital/CRM et communiquer efficacement avec les équipes.": "Deliver readable indicators, map the phygital/CRM customer journey and communicate effectively with teams.", "Profil SEI :": "SEI profile:", "Social · Entreprenant · Investigateur": "Social · Enterprising · Investigative", "Ouvrir mon Portfolio Canva ↗": "Open my Canva Portfolio ↗", "🎨 Portfolio Canva ↗": "🎨 Canva Portfolio ↗", "01 · Investigateur": "01 · Investigative", "Collecte, Modélisation & SQL": "Collection, Modeling & SQL", "Traduction des processus d'entreprise en schémas relationnels clairs, écriture de requêtes SQL fiables et vérification de l'intégrité des données.": "Translating business processes into clear relational schemas, writing reliable SQL queries and checking data integrity.", "02 · Entreprenant": "02 · Enterprising", "Développement, Structures & ERP Odoo": "Development, Structures & Odoo ERP", "Développement d'applications structurées (C, Java, C#, JavaScript) et paramétrage des flux de gestion (Odoo Stock & Facturation) avec versioning Git/GitHub.": "Developing structured applications (C, Java, C#, JavaScript) and configuring management flows (Odoo Inventory & Invoicing) with Git/GitHub versioning.", "Business Intelligence & Restitution": "Business Intelligence & Reporting", "Synthèse des résultats pour les décideurs, cartographie phygital/CRM et communication visuelle claire (Canva, présentations et travail en équipe).": "Summarizing results for decision-makers, phygital/CRM mapping and clear visual communication (Canva, presentations and teamwork).", "Maternelle": "Native", "Processus :": "Process:", "Résultat :": "Result:", "Choix technique :": "Technical choice:", "2026 · Web & IA": "2026 · Web & AI", "Binôme · ESSECT L2": "Pair project · ESSECT Year 2", "maquettage UX → logique JS → tests flux": "UX mockups → JS logic → flow testing", "interface fluide sans rechargement, soutenance 35 slides": "smooth interface with no page reloads, 35-slide defense", "2026 · E-Business & Terrain": "2026 · E-Business & Fieldwork", "Marketing Digital": "Digital Marketing", "Projet universitaire": "University project", "visite terrain + entretiens responsables métiers": "field visit + interviews with business managers", "cartographie omnicanale complète & recommandations": "full omnichannel mapping & recommendations", "2025 · Langage C & ASD 2": "2025 · C Language & ASD 2", "Langage C": "C Language", "Structures de données": "Data Structures", "listes chaînées & structures modulaires": "linked lists & modular structures", "CRUD complet en mémoire, tri dynamique & code fiable": "full in-memory CRUD, dynamic sorting & reliable code", "Design graphique": "Graphic design", "Dépôts publics": "Public repositories", "Chargement des dépôts GitHub…": "Loading GitHub repositories…", "Aucun dépôt public affiché pour le moment.": "No public repository to show yet.", "Projet universitaire ou personnel": "University or personal project", "Projet personnel": "Personal project", "Dépôt public GitHub — développement et expérimentation technique.": "Public GitHub repository — development and technical experimentation.", "Voir sur GitHub ↗": "View on GitHub ↗", "Voir mon profil GitHub ↗": "View my GitHub profile ↗", "Accéder directement aux dépôts d'Ons Ben Ameur": "Go straight to Ons Ben Ameur's repositories", "2025 – Présent": "2025 – Present", "Licence en Informatique de gestion (Business Computing)": "Bachelor's in Business Computing (Informatique de gestion)", "ESSECT — École Supérieure des Sciences Économiques et Commerciales de Tunis": "ESSECT — Higher School of Economic and Commercial Sciences of Tunis", "Baccalauréat Mathématiques — Mention Assez Bien": "Baccalaureate in Mathematics — Honors (Assez Bien)", "Lycée Laouina, Tunisie · Solide base en logique et algorithmique": "Laouina High School, Tunisia · Solid foundation in logic and algorithmics", "Certifications officielles The Hashgraph Association": "Official certifications from The Hashgraph Association", "Design graphique & Montage vidéo (Canva, VN, CapCut)": "Graphic Design & Video Editing (Canva, VN, CapCut)", "Création visuelle et montage dynamique pour communication digitale": "Visual creation and dynamic editing for digital communication", "Été 2026": "Summer 2026", "Odoo (ERP) — Workshop pratique de 3 jours": "Odoo (ERP) — 3-day hands-on workshop", "Prise en main des modules Stock et Facturation": "Hands-on with the Inventory and Invoicing modules", "Formation certifiante Git & GitHub": "Git & GitHub certification course", "Gestion de versions et workflows collaboratifs": "Version control and collaborative workflows", "En cours": "Ongoing", "Département Communication — InfoLab (ESSECT)": "Communication Department — InfoLab (ESSECT)", "Organisation, couverture d'événements, création visuelle et montage vidéo": "Organization, event coverage, visual creation and video editing", "Responsable jeunesse — Croissant-Rouge tunisien": "Youth Leader — Tunisian Red Crescent", "Coordination sur le terrain, collecte/distribution de dons & certificat de premiers secours": "Fieldwork coordination, donation collection/distribution & first-aid certificate", "Construisons": "Let's build", "ensemble": "together", "Réponse rapide": "Quick reply", "Copier": "Copy", "© 2026 Ons Ben Ameur · Portfolio Informatique de Gestion (ESSECT Tunis)": "© 2026 Ons Ben Ameur · Business Computing Portfolio (ESSECT Tunis)", "Télécharger PDF": "Download PDF", "Projet": "Project", "1. Processus": "1. Process", "2. Choix clés": "2. Key choices", "3. Résultats": "3. Results", "Outils & compétences": "Tools & skills", "Titre du projet": "Project title", "Description": "Description", "Ons.OS Accueil": "Ons.OS Home", "Navigation principale": "Main navigation", "Changer de langue (FR/EN)": "Switch language (FR/EN)", "Changer le thème visuel": "Change visual theme", "Avatar 3D détouré d'Ons Ben Ameur au centre qui suit le curseur": "Cut-out 3D avatar of Ons Ben Ameur at the center, following the cursor", "Synthèse du profil SEI d'Ons Ben Ameur : Social, Entreprenant, Investigateur": "Summary of Ons Ben Ameur's SEI profile: Social, Enterprising, Investigative", "Filtrer les projets": "Filter projects", "Présentation du projet SarOns, assistant IA généraliste dans le navigateur": "Presentation of the SarOns project, a general-purpose AI assistant in the browser", "Schéma de l'écosystème phygital de Mytek : de l'expérience digitale à l'expérience physique": "Diagram of Mytek's phygital ecosystem: from digital to physical experience", "Présentation du projet ASD 2 : Gestion des tâches d'un atelier en langage C": "Presentation of the ASD 2 project: workshop task management in C", "Ons Ben Ameur sur le terrain lors d'une action solidaire avec le Croissant-Rouge tunisien": "Ons Ben Ameur in the field during a solidarity action with the Tunisian Red Crescent", "Copier l'adresse email": "Copy email address", "Copier le numéro de téléphone": "Copy phone number", "Ex. Société DataTech": "e.g. DataTech Company", "Proposition de stage Data / BI / Digital": "Data / BI / Digital internship offer", "Bonjour Ons, nous souhaitons échanger avec vous...": "Hello Ons, we would like to talk with you...", "Accès rapide": "Quick access", "Accueil": "Home", "Approche": "Approach", "Études de cas": "Case studies", "Fermer la fiche": "Close case study", "Fermer le CV": "Close resume", "CV d'Ons Ben Ameur": "Ons Ben Ameur's resume", "Développement & Web : Java, C, C#, JavaScript, HTML5 & CSS3.": "Development & Web: Java, C, C#, JavaScript, HTML5 & CSS3.", "Data & SQL : modélisation relationnelle, requêtes analytiques et BI.": "Data & SQL: relational modeling, analytical queries and BI.", "Odoo ERP & Création : Stock, Facturation, GitHub, Canva & montage vidéo.": "Odoo ERP & Creation: Inventory, Invoicing, GitHub, Canva & video editing.", "Systèmes d'information & UML : analyse métier, Business Analysis & CRM.": "Information systems & UML: business analysis, Business Analysis & CRM.", "Projets universitaires & personnels : SarOns, Mytek, Atelier C et dépôts GitHub.": "University & personal projects: SarOns, Mytek, Workshop in C and GitHub repositories.", "Certifications & Engagement : Hedera (HCF · HCDA · HBF), InfoLab ESSECT & Croissant-Rouge.": "Certifications & Involvement: Hedera (HCF · HCDA · HBF), InfoLab ESSECT & Red Crescent.", "Formation : Étudiante en 2ᵉ année d'Informatique de gestion (Business Computing) à l'ESSECT Tunis.": "Education: second-year Business Computing student at ESSECT Tunis.", "Certifications : Hedera Certified Foundation (HCF), Developer Associate (HCDA) & Business Foundation (HBF).": "Certifications: Hedera Certified Foundation (HCF), Developer Associate (HCDA) & Business Foundation (HBF).", "Objectifs : Stage Informatique de gestion, Data, Développement ou Business Intelligence.": "Goals: internship in Business Computing, Data, Development or Business Intelligence.", "Java : programmation orientée objet.": "Java: object-oriented programming.", "Langage C : listes chaînées, pointeurs et structures de données.": "C language: linked lists, pointers and data structures.", "C# : développement applicatif structuré.": "C#: structured application development.", "JavaScript : interfaces web dynamiques et chatbots.": "JavaScript: dynamic web interfaces and chatbots.", "HTML5 : sémantique, accessibilité et structure.": "HTML5: semantics, accessibility and structure.", "CSS3 : responsive design, animations et thèmes.": "CSS3: responsive design, animations and themes.", "SQL : requêtes, jointures, filtrage et analyse de données.": "SQL: queries, joins, filtering and data analysis.", "Bases de données relationnelles : modélisation, clés et intégrité.": "Relational databases: modeling, keys and integrity.", "Systèmes d'information : alignement processus métiers et SI.": "Information systems: aligning business processes and IS.", "UML : cas d'usage, diagrammes de classes et conception SI.": "UML: use cases, class diagrams and IS design.", "Git & GitHub : versioning et collaboration.": "Git & GitHub: versioning and collaboration.", "Odoo (ERP) : modules Stock et Facturation.": "Odoo (ERP): Inventory and Invoicing modules.", "Canva : présentations, supports visuels et affiches.": "Canva: presentations, visual materials and posters.", "Design graphique : identité visuelle et mise en page.": "Graphic design: visual identity and layout.", "VN / CapCut : montage vidéo dynamique.": "VN / CapCut: dynamic video editing.", "Ouverture de votre messagerie…": "Opening your email client…", "attribut": "attribute", "valeur": "value", "pole": "area", "competence": "skill", "titre": "title", "annee": "year", "Nom complet": "Full name", "Formation": "Education", "Objectif": "Goal", "Localisation": "Location", "Étudiante en 2ᵉ année Informatique de gestion (ESSECT Tunis)": "Second-year Business Computing student (ESSECT Tunis)", "Stage Informatique de gestion / Data / Dev / BI": "Internship in Business Computing / Data / Dev / BI", "Data & BDD": "Data & DB", "SQL, Bases de données relationnelles": "SQL, Relational databases", "Systèmes d'Info": "Information Systems", "UML, Odoo (ERP : Stock & Facturation)": "UML, Odoo (ERP: Inventory & Invoicing)", "Développement": "Development", "Outils & Création": "Tools & Creation", "30 Nov. 2026": "30 Nov 2026", "25 Nov. 2026": "25 Nov 2026", "20 Nov. 2026": "20 Nov 2026", "Oct–Nov 2026": "Oct–Nov 2026", "Git et GitHub — Formation certifiante": "Git and GitHub — Certification course", "Stock / Inventaire": "Inventory / Stock", "Suivi des entrées, sorties et disponibilité produits": "Tracking of incoming/outgoing goods and product availability", "Facturation": "Invoicing", "Émission de factures et suivi des règlements": "Issuing invoices and tracking payments", "Vision SI": "IS overview", "Compréhension globale des flux de gestion en entreprise": "Overall understanding of business management flows", "📄 Certified Foundation (HCF) · 20 Nov.": "📄 Certified Foundation (HCF) · 20 Nov", "📄 Certified Developer Associate (HCDA) · 25 Nov.": "📄 Certified Developer Associate (HCDA) · 25 Nov", "📄 Business Foundation (HBF) · 30 Nov.": "📄 Business Foundation (HBF) · 30 Nov"};
  const normTxt = (s) => String(s).replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim();
  const EN_MAP = new Map(Object.entries(EN_TEXT).map(([k, v]) => [normTxt(k), v]));
  const EN_REGEX = [
    [/^(\d+) lignes retournées · (.+)$/, (m) => `${m[1]} rows returned · ${m[2]}`],
    [/^(\d+) dépôts publics$/, (m) => `${m[1]} public repositories`],
    [/^Copié : (.+)$/, (m) => `Copied: ${m[1]}`],
    [/^Regard orienté : (.+)\.$/, (m) => `Gaze direction: ${EN_MAP.get(normTxt(m[1])) || m[1]}.`],
  ];
  function trStr(s) {
    const n = normTxt(s);
    if (EN_MAP.has(n)) return EN_MAP.get(n);
    for (const [re, fn] of EN_REGEX) {
      const m = n.match(re);
      if (m) return fn(m);
    }
    return null;
  }
  const tr = (s) => (currentLang === 'en' ? trStr(s) ?? s : s);
  window.ONS_I18N = { tr, lang: () => currentLang };

  const origText = new WeakMap();
  const origHtml = new WeakMap();
  const I18N_ATTRS = ['aria-label', 'title', 'alt', 'placeholder', 'data-focus-text'];
  const frTitle = document.title;

  function translateTree(root, lang) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || p.closest('script,style,[data-i18n]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (lang === 'en') {
        if (origText.has(n)) return;
        const t = trStr(n.nodeValue);
        if (t == null) return;
        origText.set(n, n.nodeValue);
        const lead = n.nodeValue.match(/^\s*/)[0];
        const trail = n.nodeValue.match(/\s*$/)[0];
        n.nodeValue = lead + t + trail;
      } else if (origText.has(n)) {
        n.nodeValue = origText.get(n);
        origText.delete(n);
      }
    });
  }

  function translateAttrs(lang) {
    const sel = I18N_ATTRS.map((a) => `[${a}]`).join(',');
    document.querySelectorAll(sel).forEach((el) => {
      I18N_ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const store = `data-fr-${a}`;
        if (lang === 'en') {
          if (el.hasAttribute(store)) return;
          const cur = el.getAttribute(a);
          const t = trStr(cur);
          if (t != null) {
            el.setAttribute(store, cur);
            el.setAttribute(a, t);
          }
        } else if (el.hasAttribute(store)) {
          el.setAttribute(a, el.getAttribute(store));
          el.removeAttribute(store);
        }
      });
    });
    document.title = lang === 'en' ? trStr(frTitle) ?? frTitle : frTitle;
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!origHtml.has(el)) origHtml.set(el, el.innerHTML);
      if (lang === 'fr') {
        el.innerHTML = origHtml.get(el);
      } else {
        const v = dict[el.getAttribute('data-i18n')];
        if (v) el.innerHTML = v;
      }
    });
    translateTree(document.body, lang);
    translateAttrs(lang);
    applyTheme(themeIdx);
    if (typeof refreshDynamicLang === 'function') refreshDynamicLang();
    document.dispatchEvent(new CustomEvent('ons:lang', { detail: lang }));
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
  let currentStoryIdx = 0;
  const stickyTitle = document.getElementById('sticky-step-title');
  const stickyDesc = document.getElementById('sticky-step-desc');
  const stickyPills = document.querySelectorAll('.sticky-pill');
  const storySteps = document.querySelectorAll('.story-step');
  function renderStory() {
    const d = STORY_DATA[currentStoryIdx];
    if (!d) return;
    if (stickyTitle) stickyTitle.textContent = tr(d.title);
    if (stickyDesc) stickyDesc.textContent = tr(d.desc);
  }

  if ('IntersectionObserver' in window && storySteps.length) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.getAttribute('data-step') || 0);
          storySteps.forEach((s) => s.classList.remove('is-active-step'));
          entry.target.classList.add('is-active-step');
          stickyPills.forEach((p, i) => p.classList.toggle('is-active', i === idx));
          currentStoryIdx = idx;
          renderStory();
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

  const CASE_STUDIES_EN = {"sarons": {"tag": "Web & AI · 2026", "title": "SarOns — AI Assistant & Web Chatbot", "summary": "A pair project with Sarra Arbaoui (second-year Business Computing students at ESSECT, supervised by Ms. Asma Ben Ammar): a general-purpose AI assistant available directly in the browser.", "process": "Defining conversational use cases, mocking up a clean interface, then implementing the exchange logic in JavaScript with no heavy dependency.", "choices": "100% client-side execution in HTML5, CSS3 and vanilla JavaScript to guarantee instant responsiveness, full keyboard accessibility and a lightweight deployment.", "results": "A smooth, responsive conversational interface validated at the university defense (complete 35-slide deck) and instantly easy to use.", "stack": ["HTML5", "CSS3", "JavaScript", "Conversational UX", "Pair work"]}, "mytek": {"tag": "E-Business & Digital Marketing · 2026", "title": "Mytek's phygital ecosystem", "summary": "A university field study analyzing how Mytek connects its e-commerce site (mytek.tn) and its physical stores to make the customer journey seamless.", "process": "On-site professional visit, preparation of interview guides, direct discussions with business managers and collection of field observations.", "choices": "Modeling of touchpoints along two axes (digital → physical and physical → digital) to identify friction points and conversion levers.", "results": "A complete map of the phygital ecosystem and concrete recommendations to strengthen omnichannel continuity.", "stack": ["E-Business", "Customer Journey", "Field Interviews", "IS & CRM Analysis"]}, "atelier": {"tag": "C Language & ASD 2 · 2025", "title": "Workshop task management (C language)", "summary": "A structured console application developed in first-year Business Computing (ASD 2, with Sarra Arbaoui, taught by Ms. Meriem El Fidha & Ms. Raouia Ayachi).", "process": "Analysis of a workshop's daily operations, design of the data structures, writing of the CRUD functions and unit tests in the console.", "choices": "Use of linked lists and modular structures in C to dynamically handle adding, priority sorting and updating tasks in memory.", "results": "A reliable, modular and documented application to follow production progress with no data loss or memory errors.", "stack": ["C Language", "Linked lists", "Algorithmics (ASD 2)", "Modular architecture"]}};

  const projectModal = document.getElementById('project-modal');
  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project');
      const base = CASE_STUDIES[id];
      const data = base && currentLang === 'en' && CASE_STUDIES_EN[id] ? { ...base, ...CASE_STUDIES_EN[id] } : base;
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
  let currentSqlKey = 'profil';
  function renderSql(key) {
    const q = SQL_QUERIES[key];
    if (!q || !sqlTable) return;
    currentSqlKey = key;
    sqlTable.querySelector('thead').innerHTML = `<tr>${q.cols.map((c) => `<th>${tr(c)}</th>`).join('')}</tr>`;
    sqlTable.querySelector('tbody').innerHTML = q.rows
      .map((r) => `<tr>${r.map((cell) => `<td>${tr(cell)}</td>`).join('')}</tr>`)
      .join('');
    if (sqlMeta) sqlMeta.textContent = tr(q.meta);
  }
  renderSql('profil');

  function refreshDynamicLang() {
    renderSql(currentSqlKey);
    renderStory();
  }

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
        if (currentLang === 'en') {
          translateTree(document.body, 'en');
          translateAttrs('en');
        }
      })
      .catch(() => {
        if (ghStatus) ghStatus.textContent = 'github.com/onsbenameur23-dotcom';
        ghList.innerHTML =
          '<a class="gh-repo" href="https://github.com/onsbenameur23-dotcom" target="_blank" rel="noopener noreferrer"><strong>Voir mon profil GitHub ↗</strong><span>Accéder directement aux dépôts d’Ons Ben Ameur</span><em>github.com/onsbenameur23-dotcom</em></a>';
        if (currentLang === 'en') translateTree(ghList, 'en');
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
