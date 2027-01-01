
// ====================================
// PORTFOLIO - NAVIGATION
// ====================================

const navigationLinks = document.querySelectorAll('nav a');

navigationLinks.forEach(link => {
    link.addEventListener('click', function () {

        navigationLinks.forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});

// ====================================
// SMOOTH SCROLLING
// ====================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (event) {

        const targetId = this.getAttribute('href');

        if (targetId === '#') {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

    });

});

// ====================================
// COPYRIGHT YEAR
// ====================================

const footer = document.querySelector('footer');

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} My Portfolio.
        Designed and developed with care.</p>
    `;
}
