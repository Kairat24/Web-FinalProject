document.addEventListener('DOMContentLoaded', function() {
    initializeBackgroundColorChanger();
    initializeCartBadge();
});

function initializeBackgroundColorChanger() {
    const btn = document.querySelector('.Btn-color');
    if (!btn) return;

    const body = document.body;
    const colors = ['#F7F0F0', '#c7f29e', '#a8d5e2', '#f9d5e5', '#e2d7f5'];
    let currentColorIndex = 0;

    btn.addEventListener('click', function() {
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        body.style.backgroundColor = colors[currentColorIndex];
        btn.textContent = `Change Background (${currentColorIndex + 1}/${colors.length})`;

        if (window.AdvancedFeatures) {
            window.AdvancedFeatures.playSound('click');
        }
    });
}

function initializeCartBadge() {
    const cartCount = localStorage.getItem('cartCount') || '0';
    const cartBadge = document.querySelector('.cart-badge');
    
    if (cartBadge && parseInt(cartCount) > 0) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = 'inline';
    }
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.transition = 'transform 0.2s ease';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

function animateOnScroll() {
    const cards = document.querySelectorAll('.product-card, .custom-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

window.addEventListener('load', animateOnScroll);