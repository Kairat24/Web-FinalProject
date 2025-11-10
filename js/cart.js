$(document).ready(function() {
    console.log('Cart functionality initialized');
    updateCartBadge();
    
    initializeAddToCartButtons();
    
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
        updateCartSummary();
    }
});

function initializeAddToCartButtons() {
    $('.btn-add-to-cart').off('click');

    $('.btn-add-to-cart').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('Add to cart button clicked');
        
        const $button = $(this);
        const $card = $button.closest('.product-card');
        
        const productName = $card.find('.product-name').text().trim();
        const priceText = $card.find('.product-price').text().trim();
        const price = parseFloat(priceText.replace('$', '').replace(',', ''));
        const description = $card.find('.product-description').text().trim();
        const imageSrc = $card.find('.product-img').attr('src');
        
        let category = 'General';
        if ($('body').hasClass('Men')) {
            category = 'Men';
        } else if ($('body').hasClass('women')) {
            category = 'Women';
        } else if ($('body').hasClass('Kids')) {
            category = 'Kids';
        }
        
        console.log('Product data:', { productName, price, description, imageSrc, category });
        
        const product = {
            name: productName,
            price: price,
            description: description,
            image: imageSrc,
            category: category,
            quantity: 1
        };

        addToCart(product);

        $button.addClass('adding');
        $button.html('<i class="bi bi-check-circle"></i> Добавлено!');
        $button.prop('disabled', true);
        
        setTimeout(() => {
            $button.removeClass('adding');
            $button.addClass('added');
            setTimeout(() => {
                $button.html('<i class="bi bi-cart-plus"></i> Add to Cart');
                $button.removeClass('added');
                $button.prop('disabled', false);
            }, 1500);
        }, 500);
    });
}

function addToCart(product) {
    console.log('Adding product to cart:', product);
    
    let cart = getCartItems();
    
    const existingIndex = cart.findIndex(item => item.name === product.name);
    
    if (existingIndex !== -1) {
        cart[existingIndex].quantity += 1;
        showToast(`Количество "${product.name}" увеличено!`, 'success');
        console.log('Product quantity increased');
    } else {
        cart.push(product);
        showToast(`"${product.name}" добавлен в корзину!`, 'success');
        console.log('New product added to cart');
    }
    
    saveCartItems(cart);
    updateCartBadge();
    
    console.log('Cart updated:', cart);
}

function getCartItems() {
    const cartData = localStorage.getItem('cart');
    if (!cartData) {
        console.log('Cart is empty');
        return [];
    }
    
    try {
        const cart = JSON.parse(cartData);
        console.log('Cart loaded:', cart);
        return Array.isArray(cart) ? cart : [];
    } catch (e) {
        console.error('Error parsing cart:', e);
        return [];
    }
}

function saveCartItems(items) {
    console.log('Saving cart:', items);
    localStorage.setItem('cart', JSON.stringify(items));
}

function updateCartBadge() {
    const cart = getCartItems();
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    console.log('Total items in cart:', totalItems);
    
    $('.cart-badge').each(function() {
        const $badge = $(this);
        if (totalItems > 0) {
            $badge.text(totalItems);
            $badge.show();
            $badge.addClass('bounce');
            setTimeout(() => $badge.removeClass('bounce'), 500);
        } else {
            $badge.hide();
        }
    });
}

function loadCart() {
    const cartItems = getCartItems();
    const $cartContainer = $('#cartItems');
    const $emptyCart = $('#emptyCart');
    
    console.log('Loading cart page with items:', cartItems);
    
    if (!cartItems || cartItems.length === 0) {
        console.log('Cart is empty - showing empty message');
        $emptyCart.show();
        $cartContainer.hide();
        return;
    }
    
    console.log('Cart has items - displaying them');
    $emptyCart.hide();
    $cartContainer.show().empty();
    
    cartItems.forEach((item, index) => {
        const itemHTML = `
            <div class="cart-item card mb-3 border-0 shadow-sm" data-index="${index}">
                <div class="card-body p-4">
                    <div class="row align-items-center">
                        <div class="col-md-2 col-12 text-center mb-3 mb-md-0">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        </div>
                        <div class="col-md-4 col-12 mb-3 mb-md-0">
                            <h5 class="fw-bold mb-2">${item.name}</h5>
                            <p class="text-muted mb-1 small">${item.description}</p>
                            <span class="badge bg-secondary mt-2">${item.category}</span>
                        </div>
                        <div class="col-md-2 col-6 text-center mb-3 mb-md-0">
                            <p class="fw-bold mb-0 fs-5">$${item.price.toFixed(2)}</p>
                        </div>
                        <div class="col-md-3 col-6 mb-3 mb-md-0">
                            <div class="quantity-control justify-content-center">
                                <button class="quantity-btn decrease-qty" data-index="${index}">
                                    <i class="bi bi-dash"></i>
                                </button>
                                <span class="fw-bold fs-5 mx-3">${item.quantity}</span>
                                <button class="quantity-btn increase-qty" data-index="${index}">
                                    <i class="bi bi-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-md-1 col-12 text-center">
                            <button class="btn btn-danger btn-sm remove-item" data-index="${index}">
                                <i class="bi bi-trash"></i> Удалить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        $cartContainer.append(itemHTML);
    });

    attachCartEventListeners();
}

function attachCartEventListeners() {
    $('.increase-qty').off('click').on('click', function() {
        const index = $(this).data('index');
        updateQuantity(index, 1);
    });
    
    $('.decrease-qty').off('click').on('click', function() {
        const index = $(this).data('index');
        updateQuantity(index, -1);
    });

    $('.remove-item').off('click').on('click', function() {
        const index = $(this).data('index');
        removeItem(index);
    });
}

function updateQuantity(index, change) {
    const cartItems = getCartItems();
    
    if (cartItems[index]) {
        cartItems[index].quantity = (cartItems[index].quantity || 1) + change;
        
        if (cartItems[index].quantity <= 0) {
            removeItem(index);
            return;
        }
        
        saveCartItems(cartItems);
        loadCart();
        updateCartSummary();
        updateCartBadge();
        
        if (change > 0) {
            showToast('Количество увеличено', 'success');
        } else {
            showToast('Количество уменьшено', 'info');
        }
    }
}

function removeItem(index) {
    const cartItems = getCartItems();
    
    if (cartItems[index]) {
        const removedItem = cartItems[index];
        cartItems.splice(index, 1);
        saveCartItems(cartItems);
        loadCart();
        updateCartSummary();
        updateCartBadge();
        
        showToast(`"${removedItem.name}" удален из корзины`, 'info');
    }
}

function updateCartSummary() {
    const cartItems = getCartItems();
    
    let subtotal = 0;
    cartItems.forEach(item => {
        subtotal += (item.price * (item.quantity || 1));
    });
    
    const shipping = subtotal >= 50 ? 0 : 5.99;
    const tax = subtotal * 0.08; 
    const total = subtotal + shipping + tax;
    
    $('#subtotal').text(`$${subtotal.toFixed(2)}`);
    $('#shipping').text(shipping === 0 ? 'БЕСПЛАТНО' : `$${shipping.toFixed(2)}`);
    $('#tax').text(`$${tax.toFixed(2)}`);
    $('#total').text(`$${total.toFixed(2)}`);
    
    if (shipping === 0) {
        $('#shipping').removeClass('text-danger').addClass('text-success');
    } else {
        $('#shipping').removeClass('text-success').addClass('text-danger');
    }
}

window.addToCart = addToCart;
window.getCartItems = getCartItems;
window.updateCartBadge = updateCartBadge;

$(document).on('DOMNodeInserted', function(e) {
    if ($(e.target).hasClass('product-card') || $(e.target).find('.product-card').length > 0) {
        console.log('New products detected, reinitializing buttons');
        setTimeout(initializeAddToCartButtons, 100);
    }
});

window.clearCart = function() {
    if (confirm('Вы уверены, что хотите очистить корзину?')) {
        localStorage.removeItem('cart');
        loadCart();
        updateCartSummary();
        updateCartBadge();
        showToast('Корзина очищена', 'info');
    }
};

$(document).on('click', '#checkoutBtn', function() {
    const cartItems = getCartItems();
    if (cartItems.length === 0) {
        showToast('Ваша корзина пуста!', 'warning');
        return;
    }
    showToast('Перенаправление на оформление заказа...', 'success');
    setTimeout(() => {
        showToast('Функция оформления заказа скоро появится!', 'info');
    }, 1500);
});

$(document).on('click', '#applyPromo', function() {
    const promoCode = $('#promoCode').val().trim().toUpperCase();
    
    if (!promoCode) {
        showToast('Пожалуйста, введите промокод', 'warning');
        return;
    }
    
    const promoCodes = {
        'SAVE10': 10,
        'SAVE20': 20,
        'WELCOME': 15,
        'FIRST': 25
    };
    
    if (promoCodes[promoCode]) {
        const discount = promoCodes[promoCode];
        showToast(`Промокод применен! Скидка ${discount}%`, 'success');
        
        const cartItems = getCartItems();
        let subtotal = 0;
        cartItems.forEach(item => {
            subtotal += (item.price * (item.quantity || 1));
        });
        
        const discountAmount = subtotal * (discount / 100);
        $('#discount').text(`-$${discountAmount.toFixed(2)}`);
        
    } else {
        showToast('Неверный промокод', 'error');
    }
});

console.log('Cart fix script loaded successfully');