/* =========================================================
   1. TRADUCTIONS ANGLAISES
   Chaque clé correspond à un data-i18n (ou data-i18n-ph) du HTML.
   ========================================================= */
const en = {
    // Menu
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    theme_label: "Dark mode",

    // Accueil
    home_title: "Web & Mobile Developer",
    home_text: "I build online shops, booking websites and mobile apps for businesses. Software Engineering graduate, based in Ibadan, Nigeria.",
    cv_title: "My CV",
    about_cv: "View my CV (PDF, 1 page)",
    home_btn_projects: "View my projects",
    home_btn_contact: "Contact me",
    shop_open: "Open",
    shop_wip: "In progress",
    shop_free: "And yours?",
    shop_free_text: "Your business can open here",
    walk_back: "Back",
    walk_on: "Forward",
    walk_pause: "Pause",
    walk_play: "Resume",

    // À propos
    about_heading: "Who am I?",
    about_p1: "Before building online shops, I worked in a real one. From 2022 to 2026, during school holidays, I sold electronics and accessories in Abidjan, and helped run the store and its online sales. That store then asked me to build its online shop: S.E.A.",
    about_p2: "So when I build a website, I think of two people: the one who buys, and the one who runs the shop. I'm in that position too, with ELECTROMANIA, my own shop, whose app I'm developing.",
    about_p3: "I hold a degree in Computer Science (Software Engineering) from HEC Biétry (Abidjan). I now live in Ibadan, where I'm training in web development at NIIT. I work in French and English.",
    stat_years: "Years studying computer science",
    stat_projects: "Projects showcased",
    stat_thesis: "Final thesis grade",
    edu_title: "Education",
    edu1_title: "Web Development Training",
    edu2_title: "Bachelor's in Software Engineering",
    edu2_text: "Thesis: HEC Connect, a Flutter/Firebase mobile app (16/20).",
    edu3_title: "High School Diploma (Literature)",
    exp_title: "Experience",
    exp1_date: "2026 – present",
    exp1_title: "Founder & Developer — ELECTROMANIA",
    exp1_text: "Building the e-commerce app (Flutter/Firebase) for my phone and accessories shop.",
    exp2_title: "Salesperson — Semi Électronique et Accessoires",
    exp2_text: "Sales, store management and online sales (during school holidays).",

    // Compétences
    skills_heading: "My toolbox",
    lvl_strong: "Proficient",
    lvl_mid: "Intermediate",
    lvl_learning: "Learning",
    skills_back: "Back-end & Data",
    skills_tools: "Mobile & Tools",
    soft_title: "Strengths",
    soft_1: "French (native)",
    soft_2: "Fluent English",
    soft_3: "Customer relations & sales",
    soft_4: "Store management",
    soft_5: "French-English interpreting",

    // Projets
    projects_heading: "My projects",
    family_shops: "Online shops",
    family_booking: "Booking and ordering",
    family_apps: "Mobile apps",
    family_showcase: "Showcase websites",
    link_site: "Visit website",
    badge_thesis: "Thesis · 16/20",
    badge_progress: "In progress",
    p1_desc: "University app for HEC Biétry: real-time messaging, push notifications targeted by role, level and field of study, class schedule, and different access depending on the profile (student, teacher, administration).",
    p2_desc: "E-commerce app for my own shop (phones, tablets, accessories): catalog, cart, cash on delivery and an admin area to manage products and orders.",
    p3_desc: "Responsive showcase website for a burger restaurant: menu, services, JavaScript mobile menu and custom illustrations.",
    p4_desc: "Electronics and accessories shop in Treichville: searchable catalog, wholesale and retail prices, customer accounts and a management area.",
    p5_desc: "Website for a nail salon in Grand-Bassam: free time slots calculated live, customer accounts, automatic emails and management with three roles.",
    p6_desc: "Ordering website for a restaurant in Abidjan: menu, cart, order tracking, push notifications and an admin area.",
    p7_desc: "Handbag shop that can be installed on a phone: price and color filters, cart and grouped orders on WhatsApp.",
    p8_desc: "Shop for a Nigerian streetwear brand: catalog by collection, cart, delivery prices by state and orders confirmed on WhatsApp.",
    p9_desc: "Website for a business school in Abidjan: one page per program, campus life, blog and applications sent on WhatsApp.",
    link_code: "View code",
    link_detail: "Read the case study",
    filter_label: "Filter projects",
    filter_all: "All",

    // Services
    services_heading: "What I can do for you",
    s1_title: "An online shop",
    s1_text: "Your products, your prices, a cart, and orders you manage yourself.",
    s2_title: "A booking website",
    s2_text: "Your customers pick a free time, and you receive the request.",
    s3_title: "A mobile app",
    s3_text: "Accounts, messaging and notifications, with Flutter and Firebase.",
    s4_title: "A showcase website",
    s4_text: "Your business presented clearly, on phone and computer.",
    service_example: "Example:",
    services_btn: "Discuss your project on WhatsApp",

    // Contact
    contact_heading: "Let's work together",
    contact_intro: "I'm looking for an internship, a first job or freelance projects, on-site in Ibadan or remote. Feel free to reach out!",
    contact_location: "Location",
    form_name: "Your name",
    form_email: "Your email",
    form_subject: "Subject",
    form_message: "Your message",
    form_send: "Send message",

    // Footer
    footer_rights: "All rights reserved.",
    footer_credit: "Website by"
};


/* =========================================================
   2. SAUVEGARDE DU FRANÇAIS (lu directement dans le HTML)
   ========================================================= */
const fr = {};

// Les textes
document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;                  // ex : "nav_home"
    if (!(key in fr)) fr[key] = el.textContent.trim();
});

// Les placeholders du formulaire
document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;                // data-i18n-ph → dataset.i18nPh
    if (!(key in fr)) fr[key] = el.placeholder;
});

// Les libellés pour lecteurs d'écran (boutons sans texte)
document.querySelectorAll('[data-i18n-label]').forEach(el => {
    const key = el.dataset.i18nLabel;
    if (!(key in fr)) fr[key] = el.getAttribute('aria-label');
});

const translations = { fr: fr, en: en };


/* =========================================================
   3. FONCTION QUI CHANGE LA LANGUE
   ========================================================= */
const langBtn = document.querySelector('#lang-btn');
let currentLang = 'fr';

function setLanguage(lang) {
    const dict = translations[lang];

    // Remplace chaque texte
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
    });

    // Remplace chaque placeholder
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.dataset.i18nPh;
        if (dict[key]) el.placeholder = dict[key];
    });

    // Remplace chaque libellé pour lecteurs d'écran
    document.querySelectorAll('[data-i18n-label]').forEach(el => {
        const key = el.dataset.i18nLabel;
        if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    // Le CV s'ouvre dans la langue choisie
    document.querySelectorAll('.cv-link').forEach(link => {
        link.href = 'cv/CV-Rohees-SUBERU-' + lang.toUpperCase() + '.pdf';
    });

    // Met à jour la langue de la page et le titre de l'onglet
    document.documentElement.lang = lang;
    document.title = lang === 'fr'
        ? 'Rohees SUBERU | Développeur Web & Mobile'
        : 'Rohees SUBERU | Web & Mobile Developer';

    // Le bouton affiche l'AUTRE langue (celle vers laquelle on peut basculer)
    langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';

    currentLang = lang;

    // Mémorise le choix pour la prochaine visite
    try {
        localStorage.setItem('lang', lang);
    } catch (e) {
        // localStorage peut être bloqué (navigation privée) : on ignore
    }
}

// Clic sur le bouton : on bascule
langBtn.addEventListener('click', () => {
    setLanguage(currentLang === 'fr' ? 'en' : 'fr');
});

// Au chargement : on reprend la langue mémorisée (s'il y en a une)
try {
    const savedLang = localStorage.getItem('lang');
    if (savedLang === 'en') setLanguage('en');
} catch (e) {}


/* =========================================================
   4. MENU MOBILE
   ========================================================= */
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Ouvrir / fermer
menuIcon.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('active');
    menuIcon.classList.toggle('bx-x', isOpen);    // ☰ devient ✕
    menuIcon.setAttribute('aria-expanded', isOpen);   // pour les lecteurs d'écran
});

// Fermer quand on clique sur un lien du menu
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
        menuIcon.setAttribute('aria-expanded', 'false');
    });
});


/* =========================================================
   5. ANNÉE AUTOMATIQUE DANS LE FOOTER
   ========================================================= */
document.querySelector('#year').textContent = new Date().getFullYear();


/* =========================================================
   6. LES CAPTURES GLISSENT EN PLACE AU SCROLL
   ========================================================= */
const projects = document.querySelectorAll('.project');
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sans animation demandée, les captures sont déjà à leur place
if (!lessMotion) {
    projects.forEach(project => project.classList.add('away'));

    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('away');
                projectObserver.unobserve(entry.target);   // une seule fois
            }
        });
    }, {
        threshold: 0.2      // 20 % de la bande est visible
    });

    projects.forEach(project => projectObserver.observe(project));
}


/* =========================================================
   7. OMBRE DE L'EN-TÊTE AU SCROLL
   ========================================================= */
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
});


/* =========================================================
   8. LIEN ACTIF DANS LE MENU
   ========================================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;     // ex : "projects"

            navLinks.forEach(link => {
                // Le lien est actif si son href est "#projects"
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
        }
    });
}, {
    rootMargin: '-50% 0px -50% 0px'   // une ligne invisible au milieu de l'écran
});

sections.forEach(section => sectionObserver.observe(section));


/* =========================================================
   9. FILTRES DE PROJETS
   ========================================================= */
const filters = document.querySelectorAll('.filter');
const families = document.querySelectorAll('[data-family]');     // titres et projets

function showFamily(name) {
    families.forEach(el => {
        el.hidden = name !== 'all' && el.dataset.family !== name;
    });
    filters.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.filter === name);
    });
}

filters.forEach(btn => {
    btn.addEventListener('click', () => showFamily(btn.dataset.filter));
});

// Un raccourci peut viser un projet caché : on réaffiche tout avant d'y aller
document.addEventListener('click', event => {
    if (event.target.closest('.home-index a, .service-list a')) showFamily('all');
});


/* =========================================================
   10. LA RUE DE L'ACCUEIL : ELLE DÉFILE SANS FIN
   ========================================================= */
const street = document.querySelector('#street');
const walkPause = document.querySelector('#walk-pause');
const shops = [...street.children];
const SPEED = 45;               // pixels par seconde

// Des copies de la rue avant et après : on ne voit jamais le bout.
// Elles sont ignorées au clavier et par les lecteurs d'écran.
function copyStreet() {
    return shops.map(shop => {
        const copy = shop.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.tabIndex = -1;
        return copy;
    });
}

street.prepend(...copyStreet());
street.append(...copyStreet(), ...copyStreet());
street.classList.add('endless');

let loopWidth = 0;              // largeur d'une rue complète
let start = 0;                  // position où la première boutique est alignée sur le texte
let position = 0;               // position actuelle, avec les décimales
let toWalk = 0;                 // distance demandée avec Avancer ou Reculer
const hasMouse = window.matchMedia('(hover: hover)').matches;
let paused = lessMotion;        // choix du visiteur
let visible = true;             // la rue est à l'écran
let touchedAt = -Infinity;      // dernier geste du doigt ou de la molette
let lastTime = 0;

function measureStreet() {
    const progress = loopWidth ? (position - start) / loopWidth : 0;
    loopWidth = shops[0].offsetLeft - street.firstElementChild.offsetLeft;
    start = loopWidth - parseFloat(getComputedStyle(document.querySelector('.home-content')).paddingLeft);
    position = start + progress * loopWidth;
    street.scrollLeft = position;
}

// Une rue plus loin, l'image est la même : on revient en arrière sans que ça se voie
function wrap(x) {
    if (x < start - 1) return x + loopWidth;
    if (x >= start + loopWidth) return x - loopWidth;
    return x;
}

function moveStreet(time) {
    const seconds = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    // Le visiteur a fait défiler lui-même : on repart de là où il est
    if (Math.abs(street.scrollLeft - position) > 2) position = street.scrollLeft;

    const step = toWalk * Math.min(seconds * 6, 1);
    toWalk = Math.abs(toWalk) < 1 ? 0 : toWalk - step;

    // Au clavier, la boutique choisie est toujours entière à l'écran
    const focused = street.querySelector(':focus-visible');
    if (focused) {
        const box = focused.getBoundingClientRect();
        if (box.left < 0 || box.right > street.clientWidth) {
            position += box.left - (loopWidth - start);
            street.scrollLeft = position;
        }
    }

    // La rue attend pendant qu'on regarde ou qu'on touche une boutique
    const busy = focused || (hasMouse && street.matches(':hover')) || time - touchedAt < 2000;
    const next = wrap(position + step + (paused || busy ? 0 : SPEED * seconds));

    if (next !== position) {
        position = next;
        street.scrollLeft = position;
    }
    if (visible) requestAnimationFrame(moveStreet);
}

// Avance ou recule de deux boutiques
function walk(direction) {
    toWalk += direction * shops[0].offsetWidth * 2;
}

document.querySelector('#walk-back').addEventListener('click', () => walk(-1));
document.querySelector('#walk-on').addEventListener('click', () => walk(1));

function showPause() {
    walkPause.children[0].hidden = paused;      // « Pause »
    walkPause.children[1].hidden = !paused;     // « Reprendre »
}

walkPause.addEventListener('click', () => {
    paused = !paused;
    showPause();
});

['touchstart', 'touchmove', 'touchend', 'wheel'].forEach(type => {
    street.addEventListener(type, () => { touchedAt = performance.now(); }, { passive: true });
});

window.addEventListener('resize', measureStreet);
measureStreet();
showPause();

// Hors de l'écran, la rue s'arrête pour économiser la batterie
new IntersectionObserver(([entry]) => {
    const wasVisible = visible;
    visible = entry.isIntersecting;
    if (visible && !wasVisible) requestAnimationFrame(moveStreet);
}).observe(street);
requestAnimationFrame(moveStreet);

// Le rideau de chaque boutique se lève quand on arrive devant
if (!lessMotion) {
    const all = [...street.children];
    const real = all.filter(shop => !shop.classList.contains('shop-free'));
    real.forEach(shop => shop.classList.add('closed'));

    const shopObserver = new IntersectionObserver((entries) => {
        entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
            // La boutique et ses copies s'ouvrent ensemble
            const place = all.indexOf(entry.target) % shops.length;
            real.filter(shop => all.indexOf(shop) % shops.length === place).forEach(shop => {
                shop.style.setProperty('--wait', i * 0.12 + 's');   // l'une après l'autre
                shop.classList.remove('closed');
                shopObserver.unobserve(shop);
            });
        });
    }, { threshold: 0.2 });

    real.forEach(shop => shopObserver.observe(shop));
}
