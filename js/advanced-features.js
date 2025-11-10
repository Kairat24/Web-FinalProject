class Product {
    constructor(name, price, description, image, category) {
        this.name = name;
        this.price = price;
        this.description = description;
        this.image = image;
        this.category = category;
    }
    
    getDiscountedPrice(discount) {
        return (this.price * (1 - discount/100)).toFixed(2);
    }
    
    displayProduct() {
        return `
            <div class="col-xl-3 col-lg-4 col-md-6">
                <div class="product-card card h-100 border-0 shadow-sm">
                    <div class="position-relative">
                        <img src="${this.image}" alt="${this.name}" class="product-img card-img-top">
                        <span class="product-badge">NEW</span>
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h3 class="product-name card-title">${this.name}</h3>
                        <p class="product-description card-text">${this.description}</p>
                        <p class="product-price card-text fw-bold text-success">$${this.price}</p>
                        <p class="text-muted small">Discounted: $${this.getDiscountedPrice(15)}</p>
                        <button class="btn-add-to-cart btn mt-auto animated">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    }
} 

const additionalProducts = [
    new Product("Summer T-Shirt", 29.99, "Lightweight cotton t-shirt", "images/black t-shirt.jpg", "men"),
    new Product("Casual Shorts", 34.99, "Comfortable everyday shorts", "images/Baggy Shorts.jpg", "men"),
    new Product("Winter Beanie", 19.99, "Warm knitted beanie", "images/cotton sweater.jpg", "kids"),
    new Product("Sports Jacket", 79.99, "Waterproof sports jacket", "images/mockneck jacket.jpg", "men"),
    new Product("Evening Gown", 129.99, "Elegant evening dress", "images/dress.jpg", "women"),
    new Product("Designer Handbag", 89.99, "Luxury leather handbag", "images/handbag.jpg", "women")
];

function playSound(soundType) {
    const sounds = {
        click: 'sound/computer-mouse-click-352734.mp3',
        success: 'sound/computer-mouse-click-352734.mp3',
        hover: 'https://assets.mixkit.co/active_storage/sfx/247/247-preview.mp3',
        add: 'sound/computer-mouse-click-352734.mp3'
    };
    
    const audio = new Audio(sounds[soundType] || sounds.click);
    audio.volume = 0.3;
    audio.play().catch(e => console.log("Audio play failed:", e));
}

function animateElement(element, animationType) {
    switch(animationType) {
        case 'pulse':
            element.classList.add('pulse');
            setTimeout(() => element.classList.remove('pulse'), 600);
            break;
        case 'bounce':
            element.style.transform = 'translateY(-10px)';
            setTimeout(() => element.style.transform = 'translateY(0)', 300);
            break;
        case 'scale':
            element.style.transform = 'scale(0.95)';
            setTimeout(() => element.style.transform = 'scale(1)', 300);
            break;
        default:
            element.style.transform = 'scale(0.95)';
            setTimeout(() => element.style.transform = 'scale(1)', 300);
    }
}

function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    let count = 0;
    
    switch(category) {
        case 'all':
            products.forEach(product => {
                product.style.display = 'block';
                product.style.opacity = '1';
            });
            break;
        case 'cheap':
            products.forEach(product => {
                const price = parseFloat(product.querySelector('.product-price').textContent.replace('$', ''));
                const shouldShow = price < 50;
                product.style.display = shouldShow ? 'block' : 'none';
                product.style.opacity = shouldShow ? '1' : '0.5';
                if (shouldShow) count++;
            });
            break;
        case 'expensive':
            products.forEach(product => {
                const price = parseFloat(product.querySelector('.product-price').textContent.replace('$', ''));
                const shouldShow = price >= 50;
                product.style.display = shouldShow ? 'block' : 'none';
                product.style.opacity = shouldShow ? '1' : '0.5';
                if (shouldShow) count++;
            });
            break;
        case 'new':
            products.forEach(product => {
                const isNew = product.querySelector('.product-badge');
                const shouldShow = isNew !== null;
                product.style.display = shouldShow ? 'block' : 'none';
                if (shouldShow) count++;
            });
            break;
        default:
            products.forEach(product => product.style.display = 'block');
    }
    
    const resultsText = document.getElementById('filterResults');
    if (resultsText) {
        resultsText.textContent = `Found ${count} products`;
        setTimeout(() => resultsText.textContent = '', 2000);
    }
}

function initializeKeyboardNavigation() {
    document.addEventListener('keydown', function(event) {
        const gallery = document.querySelector('.gallery-thumbnails');
        if (!gallery) return;
        
        const thumbnails = document.querySelectorAll('.thumbnail');
        const activeThumb = document.querySelector('.thumbnail.active');
        let currentIndex = Array.from(thumbnails).indexOf(activeThumb);
        
        switch(event.key) {
            case 'ArrowDown':
                event.preventDefault();
                currentIndex = (currentIndex + 1) % thumbnails.length;
                thumbnails[currentIndex].click();
                break;
            case 'ArrowUp':
                event.preventDefault();
                currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
                thumbnails[currentIndex].click();
                break;
            case ' ':
                event.preventDefault();
                if (activeThumb) activeThumb.click();
                break;
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing advanced features...');
    initializeRatingSystem();
    initializeThemeToggle();
    initializeGallery();
    initializeLoadMore();
    initializeFilterButtons();
    initializeAddToCart();
    initializeKeyboardNavigation();
    initializeReadMore();
    initializePriceFilter();
});

function initializeRatingSystem() {
    const stars = document.querySelectorAll('.star');
    const ratingValue = document.getElementById('rating-value');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            
            stars.forEach((s, index) => {
                s.classList.toggle('active', index < rating);
            });
            
            if (ratingValue) {
                ratingValue.textContent = rating;
                animateElement(ratingValue.parentElement, 'pulse');
            }
            
            playSound('success');
            
            localStorage.setItem('productRating', rating);
        });
        
        star.addEventListener('mouseenter', function() {
            playSound('hover');
        });
    });
    
    const savedRating = localStorage.getItem('productRating');
    if (savedRating && stars.length > 0) {
        stars.forEach((s, index) => {
            s.classList.toggle('active', index < savedRating);
        });
        if (ratingValue) {
            ratingValue.textContent = savedRating;
        }
    }
}

function initializeThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'night') {
            document.body.classList.add('night-mode');
            if (themeIcon) themeIcon.textContent = '☀️';
            themeToggle.innerHTML = '<span class="theme-icon">☀️</span> Day Mode';
        }
        
        themeToggle.addEventListener('click', function() {
            const isNightMode = document.body.classList.toggle('night-mode');
            
            if (isNightMode) {
                if (themeIcon) themeIcon.textContent = '☀️';
                themeToggle.innerHTML = '<span class="theme-icon">☀️</span> Day Mode';
                localStorage.setItem('theme', 'night');
            } else {
                if (themeIcon) themeIcon.textContent = '🌙';
                themeToggle.innerHTML = '<span class="theme-icon">🌙</span> Night Mode';
                localStorage.setItem('theme', 'day');
            }
            
            animateElement(themeToggle, 'bounce');
            playSound('click');
        });
    }
}

function initializeGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-gallery-image');
    
    if (thumbnails.length > 0 && mainImage) {
        thumbnails[0].classList.add('active');
        
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                const fullImage = this.getAttribute('data-full');
                
                mainImage.style.opacity = '0.5';
                setTimeout(() => {
                    mainImage.src = fullImage;
                    mainImage.alt = this.alt;
                    mainImage.style.opacity = '1';
                }, 200);
                
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                animateElement(this, 'pulse');
                playSound('click');
            });
        });
    }
}

function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const additionalContainer = document.getElementById('additionalProducts');
    
    if (loadMoreBtn && additionalContainer) {
        let loaded = false;
        
        loadMoreBtn.addEventListener('click', function() {
            if (!loaded) {
                const productsHTML = additionalProducts.map(product => product.displayProduct()).join('');
                
                additionalContainer.innerHTML = productsHTML;
                loadMoreBtn.innerHTML = '<i class="bi bi-check"></i> All Products Loaded';
                loadMoreBtn.classList.remove('btn-primary');
                loadMoreBtn.classList.add('btn-success');
                loaded = true;
                
                initializeAddToCart();
                
                animateElement(additionalContainer, 'bounce');
                playSound('success');
                
                initializeFilterButtons();
            }
        });
    }
}

function initializeFilterButtons() {
    const sidebar = document.querySelector('.filters');
    if (sidebar && !document.querySelector('.filter-btn')) {
        const filterHTML = `
            <div class="filter-group mb-4">
                <label class="form-label fw-bold">Filter Products</label>
                <div class="btn-group w-100" role="group">
                    <button type="button" class="btn btn-outline-primary filter-btn active" data-filter="all">All</button>
                    <button type="button" class="btn btn-outline-primary filter-btn" data-filter="cheap">Under $50</button>
                    <button type="button" class="btn btn-outline-primary filter-btn" data-filter="expensive">$50+</button>
                    <button type="button" class="btn btn-outline-primary filter-btn" data-filter="new">New</button>
                </div>
                <div id="filterResults" class="text-center mt-2 fw-bold text-success"></div>
            </div>
        `;
        
        sidebar.insertAdjacentHTML('afterbegin', filterHTML);
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                filterProducts(filter);
                
                animateElement(this, 'scale');
                playSound('click');
            });
        });
    }
}

function initializeAddToCart() {
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.replaceWith(button.cloneNode(true));
    });
    
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.product-card');
            const productName = card.querySelector('.product-name').text();
            const priceText = card.querySelector('.product-price').text();
            const price = parseFloat(priceText.replace('$', ''));
            const description = card.querySelector('.product-description').text();
            const image = card.querySelector('.product-img').getAttribute('src');
            
            let category = 'General';
            if (document.body.classList.contains('Men')) category = 'Men';
            else if (document.body.classList.contains('women')) category = 'Women';
            else if (document.body.classList.contains('Kids')) category = 'Kids';
            
            if (window.addToCart) {
                window.addToCart({
                    name: productName,
                    price: price,
                    description: description,
                    image: image,
                    category: category
                });
            }
            
            animateElement(this, 'scale');
            playSound('add');
            
            const originalText = this.textContent;
            this.innerHTML = '<i class="bi bi-check"></i> Added to Cart!';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        });
    });
}

function updateCartCounter() {
    let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
    cartCount++;
    localStorage.setItem('cartCount', cartCount.toString());
    
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'inline' : 'none';
    }
}

function initializeReadMore() {
    document.querySelectorAll('.product-description').forEach(desc => {
        if (desc.textContent.length > 50) {
            const shortText = desc.textContent.substring(0, 50) + '...';
            const fullText = desc.textContent;
            
            desc.textContent = shortText;
            desc.setAttribute('data-full', fullText);
            
            const readMoreBtn = document.createElement('button');
            readMoreBtn.className = 'btn btn-link p-0 read-more-btn';
            readMoreBtn.textContent = 'Read More';
            readMoreBtn.style.fontSize = '0.8rem';
            
            readMoreBtn.addEventListener('click', function() {
                if (desc.textContent === shortText) {
                    desc.textContent = fullText;
                    this.textContent = 'Read Less';
                } else {
                    desc.textContent = shortText;
                    this.textContent = 'Read More';
                }
                playSound('click');
            });
            
            desc.parentNode.insertBefore(readMoreBtn, desc.nextSibling);
        }
    });
}

function initializePriceFilter() {
    const priceSlider = document.querySelector('.price-slider');
    const priceValues = document.querySelector('.price-values');
    
    if (priceSlider && priceValues) {
        priceSlider.addEventListener('input', function() {
            const value = this.value;
            const max = this.getAttribute('max');
            priceValues.textContent = `$0 - $${value}`;
            
            filterProductsByPrice(value);
        });
    }
}

function filterProductsByPrice(maxPrice) {
    const products = document.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    products.forEach(product => {
        const priceText = product.querySelector('.product-price').textContent;
        const price = parseFloat(priceText.replace('$', ''));
        
        if (price <= parseFloat(maxPrice)) {
            product.style.display = 'block';
            product.style.opacity = '1';
            visibleCount++;
        } else {
            product.style.display = 'none';
            product.style.opacity = '0.3';
        }
    });
    
    const resultsElement = document.getElementById('filterResults') || document.createElement('div');
    if (!resultsElement.id) {
        resultsElement.id = 'filterResults';
        resultsElement.className = 'text-center mt-2 fw-bold text-success';
        priceSlider.parentNode.appendChild(resultsElement);
    }
    resultsElement.textContent = `Showing ${visibleCount} products`;
    
    setTimeout(() => {
        resultsElement.textContent = '';
    }, 3000);
}

function initializeMultiStepForm() {
    const form = document.getElementById('subscribeForm');
    if (form) {
        let currentStep = 1;
        const totalSteps = 3;
        
        if (!document.querySelector('.step-indicator')) {
            const stepHTML = `
                <div class="step-indicator mb-4">
                    <div class="d-flex justify-content-between">
                        <span class="step ${currentStep >= 1 ? 'active' : ''}">1</span>
                        <span class="step ${currentStep >= 2 ? 'active' : ''}">2</span>
                        <span class="step ${currentStep >= 3 ? 'active' : ''}">3</span>
                    </div>
                </div>
            `;
            form.insertAdjacentHTML('afterbegin', stepHTML);
        }
        
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn && !form.querySelector('.form-navigation')) {
            const navHTML = `
                <div class="form-navigation d-flex justify-content-between mt-4">
                    <button type="button" class="btn btn-secondary prev-btn" style="display: none;">Previous</button>
                    <button type="button" class="btn btn-primary next-btn">Next</button>
                </div>
            `;
            submitBtn.style.display = 'none';
            submitBtn.insertAdjacentHTML('beforebegin', navHTML);
        }
    }
}

window.AdvancedFeatures = {
    filterProducts,
    playSound,
    animateElement,
    updateCartCounter
};