$(document).ready(function() {
    console.log("jQuery is ready!");
    
    initScrollProgress();        
    initSearchFunctionality();    
    initFAQSearchHighlighting();   
    initAnimatedCounters();      
    initLoadingSpinner();         
    initToastNotifications();  
    initCopyToClipboard();         
    initLazyLoading();         
    initCartNotifications();
    
    console.log("All jQuery features initialized!");
});

function initScrollProgress() {
    const $progressBar = $('.scroll-progress');
    
    $(window).scroll(function() {
        const windowHeight = $(document).height() - $(window).height();
        const scrolled = ($(window).scrollTop() / windowHeight) * 100;
        $progressBar.css('width', scrolled + '%');
    });
}

function initSearchFunctionality() {
    const $searchInput = $('#globalSearch');
    const $suggestions = $('#searchSuggestions');
    
    const products = [
        { name: "Evening Dress", category: "Women", price: "$89.99", page: "women.html" },
        { name: "Business Suit", category: "Men", price: "$95.99", page: "Men.html" },
        { name: "Casual Jeans", category: "Women", price: "$55.99", page: "women.html" },
        { name: "Winter Coat", category: "Women", price: "$120.99", page: "women.html" },
        { name: "Summer Skirt", category: "Women", price: "$45.99", page: "women.html" },
        { name: "Cotton Sweater", category: "Kids", price: "$34.99", page: "Kids.html" },
        { name: "Comfort Sweatpants", category: "Men", price: "$39.99", page: "Men.html" },
        { name: "Designer Handbag", category: "Women", price: "$75.99", page: "women.html" }
    ];
    
    $searchInput.on('input', function() {
        const query = $(this).val().toLowerCase().trim();
        
        if (query.length === 0) {
            $suggestions.hide().empty();
            return;
        }
        
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
        
        displaySuggestions(filteredProducts, query);
    });
    
    function displaySuggestions(products, query) {
        $suggestions.empty();
        
        if (products.length === 0) {
            $suggestions.hide();
            return;
        }
        
        products.forEach(product => {
            const $item = $('<div class="autocomplete-item"></div>');
            const highlightedName = highlightText(product.name, query);
            
            $item.html(`
                <div class="fw-bold">${highlightedName}</div>
                <div class="small text-muted">${product.category} • ${product.price}</div>
            `);
            
            $item.on('click', function() {
                $searchInput.val(product.name);
                $suggestions.hide();
                showToast(`Searching for: ${product.name}`, 'info');

                setTimeout(() => {
                    window.location.href = product.page;
                }, 1000);
            });
            
            $suggestions.append($item);
        });
        
        $suggestions.show();
    }
    
    $(document).on('click', function(e) {
        if (!$(e.target).closest('#globalSearch, #searchSuggestions').length) {
            $suggestions.hide();
        }
    });
}

function initFAQSearchHighlighting() {
    const $faqSearch = $('#faqSearch');
    let originalFAQContent = {};
    
    $('.accordion-button, .accordion-body').each(function() {
        const id = $(this).closest('.accordion-item').find('.accordion-button').attr('data-bs-target');
        if (!originalFAQContent[id]) {
            originalFAQContent[id] = {
                button: $(this).closest('.accordion-item').find('.accordion-button').html(),
                body: $(this).closest('.accordion-item').find('.accordion-body').html()
            };
        }
    });
    
    $faqSearch.on('input', function() {
        const query = $(this).val().toLowerCase().trim();
        
        if (query.length === 0) {

            $.each(originalFAQContent, function(id, content) {
                $(id).siblings('.accordion-header').find('.accordion-button').html(content.button);
                $(id).find('.accordion-body').html(content.body);
            });
            $('.accordion-item').show();
            return;
        }
        
        let hasMatches = false;
        
        $('.accordion-item').each(function() {
            const $item = $(this);
            const buttonText = originalFAQContent['#' + $item.find('.accordion-collapse').attr('id')]?.button || '';
            const bodyText = originalFAQContent['#' + $item.find('.accordion-collapse').attr('id')]?.body || '';
            
            const buttonMatch = buttonText.toLowerCase().includes(query);
            const bodyMatch = bodyText.toLowerCase().includes(query);
            
            if (buttonMatch || bodyMatch) {
                $item.show();
                hasMatches = true;
                
                if (buttonMatch) {
                    const highlightedButton = highlightText(buttonText, query);
                    $item.find('.accordion-button').html(highlightedButton);
                }
                
                if (bodyMatch) {
                    const highlightedBody = highlightText(bodyText, query);
                    $item.find('.accordion-body').html(highlightedBody);
                }
                
                const collapseId = $item.find('.accordion-collapse').attr('id');
                if (!$(`#${collapseId}`).hasClass('show')) {
                    $(`[data-bs-target="#${collapseId}"]`).click();
                }
            } else {
                $item.hide();
            }
        });
        
        if (!hasMatches) {
            showToast('No matching FAQs found', 'warning');
        }
    });
}

function initAnimatedCounters() {
    const $counters = $('.counter');
    
    function checkCounters() {
        $counters.each(function() {
            const $counter = $(this);
            const target = parseInt($counter.data('target'));
            const isInViewport = isElementInViewport($counter[0]);
            
            if (isInViewport && !$counter.hasClass('animated')) {
                animateCounter($counter, target);
                $counter.addClass('animated');
            }
        });
    }
    
    function animateCounter($element, target) {
        let current = 0;
        const increment = target / 100;
        const duration = 2000; 
        const stepTime = duration / 100;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                $element.text(target);
                clearInterval(timer);
            } else {
                $element.text(Math.floor(current));
            }
        }, stepTime);
    }
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    checkCounters();
    $(window).on('scroll', checkCounters);
}

function initLoadingSpinner() {
    $('#subscribeForm').on('submit', function(e) {
        e.preventDefault();
        
        const $btn = $('#submitBtn');
        const originalText = $btn.html();
        
        $btn.html(`
            <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            Please wait...
        `);
        $btn.prop('disabled', true);
        $btn.addClass('btn-loading');

        setTimeout(() => {

            $btn.html(originalText);
            $btn.prop('disabled', false);
            $btn.removeClass('btn-loading');
            
            showToast('Registration successful! Welcome to our store!', 'success');
            
            $('#popup').show();
        }, 2000);
    });
    
    $('#closePopup').on('click', function() {
        $('#popup').hide();
    });
}

let activeToasts = new Set();

function initToastNotifications() {
}

function showToast(message, type = 'info') {
 
    const toastKey = `${message}-${type}`;
    if (activeToasts.has(toastKey)) {
        return; 
    }
    
    const toastId = 'toast-' + Date.now();
    const $toast = $(`
        <div class="toast-notification toast-${type}" id="${toastId}">
            <div class="toast-message">${message}</div>
            <button class="toast-close">&times;</button>
        </div>
    `);
    
    activeToasts.add(toastKey);
    
    $('#toastContainer').append($toast);
    
    setTimeout(() => {
        removeToast($toast, toastKey);
    }, 5000);
    
    $toast.find('.toast-close').on('click', function() {
        removeToast($toast, toastKey);
    });
}

function removeToast($toast, toastKey) {
    $toast.addClass('toast-hiding');
    setTimeout(() => {
        $toast.remove();

        if (toastKey) {
            activeToasts.delete(toastKey);
        }
    }, 300);
}

function initCopyToClipboard() {
    $('.copy-btn').on('click', function() {
        const $btn = $(this);
        const textToCopy = $btn.data('text');
        

        navigator.clipboard.writeText(textToCopy).then(() => {

            $btn.addClass('copied');
            $btn.html('<i class="bi bi-check"></i> Copied!');
            
            showToast('Copied to clipboard!', 'success');
            
            setTimeout(() => {
                $btn.removeClass('copied');
                $btn.html('<i class="bi bi-clipboard"></i> Copy');
            }, 2000);
            
        }).catch(err => {
            console.error('Failed to copy: ', err);
            showToast('Failed to copy text', 'error');
        });
    });
}

function initLazyLoading() {
    const $lazyImages = $('img.lazy');
    
    if ('IntersectionObserver' in window) {
        const lazyImageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const $img = $(entry.target);
                    loadImage($img);
                    lazyImageObserver.unobserve(entry.target);
                }
            });
        });
        
        $lazyImages.each(function() {
            lazyImageObserver.observe(this);
        });
    } else {

        $lazyImages.each(function() {
            loadImage($(this));
        });
    }
    
    function loadImage($img) {
        const src = $img.attr('src');
        $img.on('load', function() {
            $img.addClass('loaded');
        }).attr('src', src);
    }
}

function initCartNotifications() {
    
    $('.btn-add-to-cart').on('click', function(e) {
        e.preventDefault();
        
        const $btn = $(this);
        const productName = $btn.closest('.product-card').find('.product-name').text();
        
        $btn.addClass('pulse');
        setTimeout(() => $btn.removeClass('pulse'), 600);

        updateCartCounter();

        showToast(`"${productName}" added to cart!`, 'success');

        const originalText = $btn.html();
        $btn.html('<i class="bi bi-check"></i> Added!');
        $btn.prop('disabled', true);
        
        setTimeout(() => {
            $btn.html(originalText);
            $btn.prop('disabled', false);
        }, 2000);
    });
}

function updateCartCounter() {
    let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
    cartCount++;
    localStorage.setItem('cartCount', cartCount.toString());
    
    const $cartBadge = $('.cart-badge');
    $cartBadge.text(cartCount);
    $cartBadge.show();
    $cartBadge.addClass('pulse');
    setTimeout(() => $cartBadge.removeClass('pulse'), 600);
}


function highlightText(text, query) {
    if (!query) return text;
    
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function initCartBadge() {
    const cartCount = localStorage.getItem('cartCount') || '0';
    if (parseInt(cartCount) > 0) {
        $('.cart-badge').text(cartCount).show();
    }
}

initCartBadge();

window.showToast = showToast;
window.updateCartCounter = updateCartCounter;

function initGalleryWithDescriptions() {
    const $thumbnails = $('.thumbnail');
    const $mainImage = $('#main-gallery-image');
    const $productTitle = $('#current-product-title');
    const $productDescription = $('#current-product-description');
    
    if ($thumbnails.length > 0 && $mainImage.length > 0) {
        const activeThumb = $thumbnails.filter('.active');
        if (activeThumb.length > 0) {
            $productTitle.text(activeThumb.data('title') || 'Product');
            $productDescription.text(activeThumb.data('description') || 'Product description');
        }
        
        $thumbnails.on('click', function() {
            const $this = $(this);
            const fullImage = $this.data('full');
            const title = $this.data('title') || 'Product';
            const description = $this.data('description') || 'Product description';
            
            $mainImage.css('opacity', '0.3');
            setTimeout(() => {
                $mainImage.attr('src', fullImage);
                $mainImage.attr('alt', $this.attr('alt'));
                $mainImage.css('opacity', '1');
                
                $productTitle.fadeOut(200, function() {
                    $(this).text(title).fadeIn(200);
                });
                
                $productDescription.fadeOut(200, function() {
                    $(this).text(description).fadeIn(200);
                });
            }, 200);
            
            $thumbnails.removeClass('active');
            $this.addClass('active');
            
            animateElement($this, 'pulse');
            playSound('click');
        });
        

        $(document).on('keydown', function(event) {
            const $activeThumb = $('.thumbnail.active');
            let currentIndex = $thumbnails.index($activeThumb);
            
            switch(event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    currentIndex = (currentIndex + 1) % $thumbnails.length;
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    currentIndex = (currentIndex - 1 + $thumbnails.length) % $thumbnails.length;
                    break;
                default:
                    return;
            }
            
            $thumbnails.eq(currentIndex).click();
        });
    }
}

$(document).ready(function() {
    console.log("jQuery is ready!");
    
    initScrollProgress();
    initSearchFunctionality();
    initFAQSearchHighlighting();
    initAnimatedCounters();
    initLoadingSpinner();
    initToastNotifications();
    initCopyToClipboard();
    initLazyLoading();
    initCartNotifications();
    initGalleryWithDescriptions(); 
    
    console.log("All jQuery features initialized!");
});