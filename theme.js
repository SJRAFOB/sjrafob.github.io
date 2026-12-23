/* Mode sombre, partagé par l'accueil et les pages détaillées.
   Chargé dans <head>, avant les styles : la page ne clignote pas en blanc. */
(function () {
    const root = document.documentElement;
    let saved = null;
    try {
        saved = localStorage.getItem('theme');
    } catch (e) {}

    // Sans choix enregistré, on suit le réglage de l'appareil
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = saved === 'dark' || saved === 'light' ? saved : (dark ? 'dark' : 'light');

    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.querySelector('#theme-btn');
        btn.setAttribute('aria-pressed', root.dataset.theme === 'dark');

        btn.addEventListener('click', () => {
            root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            btn.setAttribute('aria-pressed', root.dataset.theme === 'dark');
            try {
                localStorage.setItem('theme', root.dataset.theme);
            } catch (e) {}
        });
    });
})();
