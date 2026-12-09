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
            'project.c1.title': 'Infrastruktur, dalam fokus.',
            'project.c1.desc': 'Konsep dasbor pemantauan untuk melihat kesehatan sistem dengan lebih jelas.',
            'project.c2.title': 'Peta jaringan.',
            'project.c2.desc': 'Studi visual tentang bagaimana perangkat dan koneksi saling terhubung.',
            'project.c3.title': 'Ruang kerja yang lebih jelas.',
            'project.c3.desc': 'Ruang fokus untuk belajar, membuat, dan terus memperbaiki.',
            'project.back': '← Kembali ke daftar',
            'project.overview': 'Ringkasan proyek',
            'project.highlights': 'Sorotan utama',
            'project.p1.overview': 'Dasbor ini merangkum ketersediaan layanan, kapasitas host, dan aktivitas jaringan dalam satu tampilan. Insiden ditampilkan lebih dulu, lalu sinyal pendukung di dekatnya.',
            'project.p1.h1': 'Status layanan dan host sekilas pandang',
            'project.p1.h2': 'Aktivitas jaringan beserta ketersediaan',
            'project.p1.h3': 'Ringkasan status yang mudah dipindai',
            'project.p2.overview': 'Peta ini memperlihatkan bagaimana perangkat, tautan, dan lalu lintas saling berhubungan. Dari gambaran besar topologi, pembaca bisa turun ke satu koneksi yang perlu diperiksa.',
            'project.p2.h1': 'Hubungan antarperangkat yang mudah dibaca',
            'project.p2.h2': 'Topologi dari gambaran umum hingga detail',
            'project.p2.h3': 'Penanda status untuk investigasi cepat',
            'project.p3.overview': 'Ruang kerja ini tempat ide dicoba, dibangun, dan diperbaiki. Fokusnya kerapian dan kejelasan, supaya setiap perubahan mudah ditelusuri.',
            'project.p3.h1': 'Lingkungan kerja yang rapi',
            'project.p3.h2': 'Iterasi kecil dan sering',
            'project.p3.h3': 'Dokumentasi yang mudah diikuti',
            'contact.title': 'Mari bicara<br>teknologi.',
            'contact.intro': 'Pilih kanal yang sesuai dengan percakapan, dari pembaruan profesional dan kode hingga hal yang sedang saya dengarkan.',
            'contact.form': 'Atau kirim pesan langsung',
            'contact.send': 'Kirim',
            'contact.c1.desc': 'Untuk ide proyek, kolaborasi, dan pertanyaan teknis.',
            'contact.c2.desc': 'Pembaruan profesional dan percakapan seputar infrastruktur, jaringan, dan pengembangan web.',
            'contact.c3.desc': 'Kode, skrip, dan eksperimen yang sedang saya kerjakan.',
            'contact.c4.desc': 'Cuplikan keseharian dan hal-hal di balik layar.',
            'contact.c5.desc': 'Video singkat tentang teknologi dan kehidupan sehari-hari.',
            'contact.c6.desc': 'Aktivitas lari dan bersepeda.',
            'contact.c7.desc': 'Musik yang sedang saya dengarkan.',
            'hero.desc': 'Saya adalah Administrator Infrastruktur TI dan Sistem Linux dengan pengalaman langsung di lapangan. Saat ini saya berfokus pada administrasi Ubuntu Server, layanan jaringan Linux, dan pengembangan web dengan Python.',
            'about.edu1.period': '2023 – 2026',
            'about.edu1.major': 'Teknik Jaringan Komputer dan Telekomunikasi',
            'about.edu1.desc': 'Menyelesaikan program tiga tahun yang berfokus pada perangkat keras komputer, jaringan fisik, routing dan switching, serta pengalaman magang sebagai teknisi lapangan.',
            'about.edu2.period': '2026 – 2027',
            'about.edu2.major': 'Administrasi Jaringan dan Sistem',
            'about.edu2.desc': 'Saat ini memperdalam administrasi Ubuntu Server, layanan jaringan Linux, Python, dan dasar keamanan sistem.',
            'about.org1.period': 'Agu 2026 – Sekarang',
            'about.org1.desc': 'Memimpin koordinasi organisasi, inisiatif mahasiswa, dan hubungan eksternal.',
            'about.org2.period': 'Sep 2024 – Okt 2025',
            'about.skill1.title': 'Infrastruktur Jaringan & Perangkat Keras',
            'about.skill1.desc': 'Dibangun di atas pendidikan Teknik Jaringan Komputer, saya bekerja langsung dengan perakitan perangkat keras, instalasi Windows dan Ubuntu, serta konfigurasi perangkat jaringan seperti router MikroTik dan access point.',
            'about.skill2.title': 'Administrasi Ubuntu Server',
            'about.skill2.desc': 'Saya mengelola server Ubuntu untuk layanan jaringan Linux, termasuk pengaturan pengguna, layanan, dan pemantauan dasar.',
            'about.skill3.title': 'Pengembangan Web dengan Python',
            'about.skill3.desc': 'Saya membangun situs dengan Django, mulai dari model data, formulir, hingga tampilan halaman yang responsif.',
            'footer.copy': '© 2026 Portofolio Saya. Dibangun dengan Django.',
            'title.home': 'Beranda | Portofolio Saya',
            'title.about': 'Tentang Saya | Portofolio Saya',
            'title.project': 'Proyek | Portofolio Saya',
            'title.contact': 'Kontak | Portofolio Saya',
            'about.org2.desc': 'Memimpin divisi yang mendukung kegiatan dan minat serta bakat siswa.',
            'home.edu.body': 'Fondasi teknis saya dimulai dari Teknik Jaringan Komputer dan Telekomunikasi di SMK IT Smart Informatika Surakarta.',
            'home.lead.body': 'Di luar sistem teknis, saya aktif dalam kepemimpinan organisasi mahasiswa, termasuk sebagai Ketua BEM di PeTIK Depok.',
            'home.proj.body': 'Proyek-proyek saya lahir dari pekerjaan langsung di bidang infrastruktur TI dan jaringan, serta dari minat membangun aplikasi web yang jelas dan andal.',
            'home.social.body': 'Terbuka untuk diskusi tentang infrastruktur, jaringan, dan pengembangan web.',
            'home.education': 'Pendidikan & Pengalaman Lapangan',
            'home.leadership': 'Kepemimpinan & Organisasi',
            'home.projects': 'Proyek & Pencapaian',
            'home.socials': 'Sosial & Dokumentasi',
            'home.viewEducation': 'Lihat pendidikan',
            'home.moreAboutMe': 'Selengkapnya',
            'home.exploreProjects': 'Jelajahi proyek',
            'home.connect': 'Terhubung dengan saya'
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
            'project.c1.title': 'Infrastructure, in focus.',
            'project.c1.desc': 'A monitoring dashboard concept for a clearer view of system health.',
            'project.c2.title': 'The network map.',
            'project.c2.desc': 'A visual study of how devices and connections fit together.',
            'project.c3.title': 'A clearer workspace.',
            'project.c3.desc': 'A focused space for learning, making, and iterating.',
            'project.back': '← Back to grid',
            'project.overview': 'Project overview',
            'project.highlights': 'Key highlights',
            'project.p1.overview': 'This dashboard brings service availability, host capacity, and network activity into one view. Incidents surface first, with supporting signals close at hand.',
            'project.p1.h1': 'At-a-glance service and host status',
            'project.p1.h2': 'Network activity alongside availability',
            'project.p1.h3': 'Status summaries that are easy to scan',
            'project.p2.overview': 'The network map shows how devices, links, and traffic relate to one another. It moves from the overall topology down to the specific connection that needs attention.',
            'project.p2.h1': 'Readable device-to-device relationships',
            'project.p2.h2': 'Topology from overview to detail',
            'project.p2.h3': 'Status cues for quick investigation',
            'project.p3.overview': 'This is where ideas are tried, built, and refined. The focus is on tidiness and clarity, so every change is easy to trace.',
            'project.p3.h1': 'A tidy working environment',
            'project.p3.h2': 'Small, frequent iterations',
            'project.p3.h3': 'Documentation that is easy to follow',
            'contact.title': 'Let\'s talk<br>technology.',
            'contact.intro': 'Choose the place that fits the conversation, from professional updates and code to what I am listening to.',
            'contact.form': 'Or send a message directly',
            'contact.send': 'Send',
            'contact.c1.desc': 'For project ideas, collaboration, and technical questions.',
            'contact.c2.desc': 'Professional updates and conversations on infrastructure, networking, and web development.',
            'contact.c3.desc': 'Code, scripts, and experiments I am working on.',
            'contact.c4.desc': 'Everyday glimpses and behind-the-scenes moments.',
            'contact.c5.desc': 'Short videos about technology and everyday life.',
            'contact.c6.desc': 'Running and cycling activity.',
            'contact.c7.desc': 'Music I am listening to right now.',
            'hero.desc': 'I am an IT Infrastructure and Linux System Administrator with hands-on field experience. I currently focus on Ubuntu Server administration, Linux network services, and web development with Python.',
            'about.edu1.period': '2023 – 2026',
            'about.edu1.major': 'Computer Network and Telecommunication Engineering',
            'about.edu1.desc': 'Completed a three-year program focused on computer hardware, physical networking, routing and switching, and field technician internship experience.',
            'about.edu2.period': '2026 – 2027',
            'about.edu2.major': 'Network and System Administration',
            'about.edu2.desc': 'Currently deepening Ubuntu Server administration, Linux network services, Python, and system security fundamentals.',
            'about.org1.period': 'Aug 2026 – Present',
            'about.org1.desc': 'Leading organizational coordination, student initiatives, and external relations.',
            'about.org2.period': 'Sep 2024 – Oct 2025',
            'about.skill1.title': 'IT Infrastructure & Hardware',
            'about.skill1.desc': 'Built on a three-year foundation in Computer Network and Telecommunication Engineering, I work hands-on with computer hardware assembly, Windows and Ubuntu OS installations, and network device configuration, including MikroTik routers and access points.',
            'about.skill2.title': 'Ubuntu Server Administration',
            'about.skill2.desc': 'I manage Ubuntu servers for Linux network services, including user management, services, and basic monitoring.',
            'about.skill3.title': 'Web Development with Python',
            'about.skill3.desc': 'I build sites with Django, from data models and forms to responsive page layouts.',
            'footer.copy': '© 2026 Portfolio. Built with Django.',
            'title.home': 'Home | Portfolio',
            'title.about': 'About Me | Portfolio',
            'title.project': 'Projects | Portfolio',
            'title.contact': 'Contact | Portfolio',
            'about.org2.desc': 'Leading the division that supports student activities and talents.',
            'home.edu.body': 'My technical foundation began in Computer Network and Telecommunication Engineering at SMK IT Smart Informatika Surakarta.',
            'home.lead.body': 'Beyond technical systems, I am active in student leadership, including as President of the Student Executive Board (BEM) at PeTIK Depok.',
            'home.proj.body': 'My projects grow from hands-on work in IT infrastructure and networking, alongside an interest in building clear, reliable web applications.',
            'home.social.body': 'Open to conversations about infrastructure, networking, and web development.',
            'home.education': 'Education & Field Experience',
            'home.leadership': 'Leadership & Organizations',
            'home.projects': 'Projects & Achievements',
            'home.socials': 'Socials & Documentation',
            'home.viewEducation': 'View education',
            'home.moreAboutMe': 'More about me',
            'home.exploreProjects': 'Explore projects',
            'home.connect': 'Connect with me'
        }
    };

    var lang = 'id';
    try { lang = localStorage.getItem('language') === 'en' ? 'en' : 'id'; } catch (e) {}

    function t(key) {
        var text = dict[lang][key];
        return text === undefined ? '' : text;
    }

    function apply() {
        var titleEl = document.querySelector('title');
        var titleKey = document.body.getAttribute('data-title-key');
        if (titleEl && titleKey && dict[lang][titleKey]) { titleEl.textContent = dict[lang][titleKey]; }
        var footerEl = document.querySelector('[data-i18n-footer]');
        if (footerEl) { footerEl.textContent = dict[lang]['footer.copy']; }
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
        document.dispatchEvent(new Event('languagechange'));
    }

    window.portfolioI18n = { t: t };

    document.querySelectorAll('[data-lang-option]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            lang = btn.getAttribute('data-lang-option');
            try { localStorage.setItem('language', lang); } catch (e) {}
            apply();
        });
    });

    apply();
})();
