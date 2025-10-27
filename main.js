// ==========================
// 🔗 Navegación y scroll activo
// ==========================
const navLinks = document.querySelectorAll('.ul-list li a');
const sections = document.querySelectorAll('section');

function removeActive() {
    navLinks.forEach(link => link.parentElement.classList.remove('active'));
}

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        const header = document.querySelector('header');
        const offset = header ? header.offsetHeight : 80;

        window.scrollTo({
            top: targetSection.offsetTop - offset,
            behavior: 'smooth'
        });

        removeActive();
        link.parentElement.classList.add('active');

        if (targetId === 'contact') {
            link.parentElement.classList.add('active');
        }
    });
});



backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
backToTop.addEventListener('mouseover', () => backToTop.style.transform = 'scale(1.2)');
backToTop.addEventListener('mouseout', () => backToTop.style.transform = 'scale(1)');

// ==========================
// 🎴 Hover en tarjetas
// ==========================
const cards = document.querySelectorAll('.project-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-8px) scale(1.05)');
    card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0) scale(1)');
});

// ==========================
// 🔄 Scroll: menú activo + Back to Top
// ==========================
window.addEventListener('scroll', () => {
    let scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            removeActive();
            const activeLink = document.querySelector(`.ul-list li a[href="#${section.id}"]`);
            if (activeLink) activeLink.parentElement.classList.add('active');
        }
    });

    backToTop.style.display = window.scrollY > 500 ? "flex" : "none";
});
