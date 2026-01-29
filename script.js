document.addEventListener('DOMContentLoaded', () => {
    // Kartlara hover yapınca konsola selam yazsın (Eğlencesine)
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.cursor = 'pointer';
        });
    });

    // Smooth scroll (Eski tarayıcılar için JS desteği, CSS'te de var ama garanti olsun)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});