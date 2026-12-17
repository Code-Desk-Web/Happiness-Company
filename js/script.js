document.addEventListener('DOMContentLoaded', function() {
    const servicesCards = document.querySelectorAll('.services-card');
    const mission = document.querySelector('.mission');
    const vision = document.querySelector('.vision');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target); // يظهر مرة واحدة ومايختفيش تاني
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px 100px 0px' }); // يبدأ قبل ما الكارت يوصل الشاشة

    servicesCards.forEach(card => {
        observer.observe(card);
    });

    observer.observe(mission);
    observer.observe(vision);
});


document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('menuToggle');
    const list = document.getElementById('navLinks');
    if (!btn || !list) return;
    const close = () => { list.classList.remove('open'); btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
        const open = list.classList.toggle('open');
        btn.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    list.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
});
