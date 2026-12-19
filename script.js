
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');

function closeMenu() {
    primaryNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    menuToggle.textContent = '☰';
}

menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

primaryNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 450);
}, { passive: true });

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
    );
    document.getElementById('formNotice').textContent =
    'Your email app will open so you can review and send the message.';
    window.location.href = `mailto:nasaipinpius@gmail.com?subject=${subject}&body=${body}`;
});

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll('main section[id]');
const navItems = primaryNav.querySelectorAll('a[href^="#"]');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        navItems.forEach(item => item.classList.toggle(
        'active', item.getAttribute('href') === `#${entry.target.id}`
        ));
    }
    });
}, { rootMargin: '-30% 0px -60% 0px' });
sections.forEach(section => observer.observe(section));
