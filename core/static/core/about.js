(function () {
    var carousel = document.querySelector('[data-carousel]');
    if (!carousel) { return; }

    var skills = [
        { title: 'Infrastruktur Jaringan & Perangkat Keras', desc: 'Dibangun di atas pendidikan Teknik Jaringan Komputer, saya bekerja langsung dengan perakitan perangkat keras, instalasi Windows dan Ubuntu, serta konfigurasi perangkat jaringan seperti router MikroTik dan access point.' },
        { title: 'Administrasi Ubuntu Server', desc: 'Saya mengelola server Ubuntu untuk layanan jaringan Linux, termasuk pengaturan pengguna, layanan, dan pemantauan dasar.' },
        { title: 'Pengembangan Web dengan Python', desc: 'Saya membangun situs dengan Django, mulai dari model data, formulir, hingga tampilan halaman yang responsif.' }
    ];

    var index = 0;
    var title = carousel.querySelector('[data-slide-title]');
    var desc = carousel.querySelector('[data-slide-desc]');
    var prev = carousel.querySelector('[data-prev]');
    var next = carousel.querySelector('[data-next]');

    function show(i) {
        index = Math.max(0, Math.min(skills.length - 1, i));
        title.textContent = skills[index].title;
        desc.textContent = skills[index].desc;
        prev.disabled = index === 0;
        next.disabled = index === skills.length - 1;
    }

    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    show(0);
})();
