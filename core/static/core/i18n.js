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
            'hero.roles.2': 'Penggemar Pengembangan Web Python',
            'about.title': 'Di balik koneksi.',
            'about.intro': 'Saya Dzulqornain, seorang Administrator Infrastruktur TI dan Sistem Linux yang juga menyukai pengembangan web.',
            'about.skills': 'Keahlian Inti',
            'about.education': 'Linimasa Pendidikan',
            'about.organizations': 'Linimasa Organisasi',
            'about.current': 'Saat Ini',
            'project.title': 'Eksplorasi<br>terpilih.',
            'project.intro': 'Proyek-proyek ini tumbuh dari pekerjaan langsung di bidang infrastruktur TI, jaringan, dan otomasi.',
            'contact.title': 'Mari bicara<br>teknologi.',
            'contact.intro': 'Pilih kanal yang sesuai dengan percakapan, dari pembaruan profesional dan kode hingga hal yang sedang saya dengarkan.',
            'home.education': 'Pendidikan & Pengalaman Lapangan',
            'home.leadership': 'Kepemimpinan & Organisasi',
            'home.projects': 'Proyek & Pencapaian',
            'home.socials': 'Sosial & Dokumentasi',
            'home.viewEducation': 'Lihat pendidikan',
            'home.moreAboutMe': 'Selengkapnya',
            'home.exploreProjects': 'Jelajahi proyek',
            'home.connect': 'Terhubung dengan saya',
            'project.c1.title': 'Infrastruktur, dalam fokus.',
            'project.c1.desc': 'Konsep dasbor pemantauan untuk melihat kesehatan sistem dengan lebih jelas.',
            'project.c2.title': 'Peta jaringan.',
            'project.c2.desc': 'Studi visual tentang bagaimana perangkat dan koneksi saling terhubung.',
            'project.c3.title': 'Ruang kerja yang lebih jelas.',
            'project.c3.desc': 'Ruang fokus untuk belajar, membuat, dan terus memperbaiki.'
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
            'hero.roles.2': 'Python Web Developer Enthusiast',
            'about.title': 'Behind the connections.',
            'about.intro': 'I am Dzulqornain, an IT Infrastructure and Linux System Administrator who also enjoys web development.',
            'about.skills': 'Core Skills',
            'about.education': 'Education Timeline',
            'about.organizations': 'Organizational Timeline',
            'about.current': 'Current',
            'project.title': 'Selected<br>explorations.',
            'project.intro': 'These projects grow from hands-on work in IT infrastructure, networking, and automation.',
            'contact.title': 'Let\'s talk<br>technology.',
            'contact.intro': 'Choose the place that fits the conversation, from professional updates and code to what I am listening to.',
            'home.education': 'Education & Field Experience',
            'home.leadership': 'Leadership & Organizations',
            'home.projects': 'Projects & Achievements',
            'home.socials': 'Socials & Documentation',
            'home.viewEducation': 'View education',
            'home.moreAboutMe': 'More about me',
            'home.exploreProjects': 'Explore projects',
            'home.connect': 'Connect with me',
            'project.c1.title': 'Infrastructure, in focus.',
            'project.c1.desc': 'A monitoring dashboard concept for a clearer view of system health.',
            'project.c2.title': 'The network map.',
            'project.c2.desc': 'A visual study of how devices and connections fit together.',
            'project.c3.title': 'A clearer workspace.',
            'project.c3.desc': 'A focused space for learning, making, and iterating.'
        }
    };

    var lang = 'id';
    try { lang = localStorage.getItem('language') === 'en' ? 'en' : 'id'; } catch (e) {}

    function apply() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var text = dict[lang][el.getAttribute('data-i18n')];
            if (text !== undefined) { el.innerHTML = text; }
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
