/* Pages détaillées : le français est dans le HTML, l'anglais dans data-en et data-en-alt.
   Le choix de langue est le même que sur l'accueil (localStorage "lang"). */
const langBtn = document.querySelector('#lang-btn');
const texts = document.querySelectorAll('[data-en]');
const images = document.querySelectorAll('[data-en-alt]');
const labels = document.querySelectorAll('[data-en-label]');

// On garde le français avant de traduire
texts.forEach(el => { el.dataset.fr = el.textContent; });
images.forEach(el => { el.dataset.frAlt = el.alt; });
labels.forEach(el => { el.dataset.frLabel = el.getAttribute('aria-label'); });

function setLanguage(lang) {
    texts.forEach(el => { el.textContent = el.dataset[lang]; });
    images.forEach(el => { el.alt = el.dataset[lang + 'Alt']; });
    labels.forEach(el => { el.setAttribute('aria-label', el.dataset[lang + 'Label']); });
    document.documentElement.lang = lang;
    langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';     // le bouton montre l'autre langue

    try {
        localStorage.setItem('lang', lang);
    } catch (e) {
        // navigation privée : on ignore
    }
}

langBtn.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'fr' ? 'en' : 'fr');
});

try {
    if (localStorage.getItem('lang') === 'en') setLanguage('en');
} catch (e) {}

document.querySelector('#year').textContent = new Date().getFullYear();
