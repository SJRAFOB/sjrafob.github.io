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
    walk_back: "Go back",
    walk_on: "Walk down the street",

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
document.querySelectorAll('.home-index a, .service-list a').forEach(link => {
    link.addEventListener('click', () => showFamily('all'));
});


/* =========================================================
   10. LA RUE DE L'ACCUEIL
   ========================================================= */
const street = document.querySelector('#street');
const walkBack = document.querySelector('#walk-back');
const walkOn = document.querySelector('#walk-on');

// Avance ou recule de deux boutiques
function walk(direction) {
    const shopWidth = street.querySelector('.shop').offsetWidth;
    street.scrollBy({ left: direction * shopWidth * 2, behavior: lessMotion ? 'auto' : 'smooth' });
}

walkBack.addEventListener('click', () => walk(-1));
walkOn.addEventListener('click', () => walk(1));

// Au bout de la rue, le bouton ne sert plus
function updateWalk() {
    walkBack.disabled = street.scrollLeft < 5;
    walkOn.disabled = street.scrollLeft + street.clientWidth > street.scrollWidth - 5;
}

street.addEventListener('scroll', updateWalk);
window.addEventListener('resize', updateWalk);
updateWalk();

// Le rideau de chaque boutique se lève quand on arrive devant
if (!lessMotion) {
    const shops = street.querySelectorAll('.shop:not(.shop-free)');
    shops.forEach(shop => shop.classList.add('closed'));

    const shopObserver = new IntersectionObserver((entries) => {
        entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
            entry.target.style.setProperty('--wait', i * 0.12 + 's');   // l'une après l'autre
            entry.target.classList.remove('closed');
            shopObserver.unobserve(entry.target);
        });
    }, { threshold: 0.2 });

    shops.forEach(shop => shopObserver.observe(shop));
}
