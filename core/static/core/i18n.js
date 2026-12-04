(function () {
    var dict = {
        id: {
            'nav.home': 'Beranda',
            'nav.about': 'Tentang',
            'nav.project': 'Proyek',
            'nav.contact': 'Kontak',
            'nav.light': 'Terang',
            'nav.dark': 'Gelap',
            'nav.language': 'Bahasa',
            'hero.lead': 'Hai!!, saya',
            'hero.name': 'Dzulqornain',
            'hero.roles.1': 'Administrator Infrastruktur TI & Sistem Linux',
            'hero.roles.2': 'Penggemar Pengembangan Web Python'
        },
        en: {
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.project': 'Project',
            'nav.contact': 'Contact',
            'nav.light': 'Light',
            'nav.dark': 'Dark',
            'nav.language': 'Language',
            'hero.lead': 'Hi!!, I\'m',
            'hero.name': 'Dzulqornain',
            'hero.roles.1': 'IT Infrastructure & Linux System Administrator',
            'hero.roles.2': 'Python Web Developer Enthusiast'
        }
    };

    var lang = 'id';
    try { lang = localStorage.getItem('language') === 'en' ? 'en' : 'id'; } catch (e) {}

    function apply() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var text = dict[lang][el.getAttribute('data-i18n')];
            if (text !== undefined) { el.textContent = text; }
        });
        document.querySelectorAll('[data-lang-option]').forEach(function (btn) {
            var active = btn.getAttribute('data-lang-option') === lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    document.querySelectorAll('[data-lang-option]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            lang = btn.getAttribute('data-lang-option');
            try { localStorage.setItem('language', lang); } catch (e) {}
            apply();
        });
    });

    apply();
})();
