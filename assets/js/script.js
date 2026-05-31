// Sample product data (in a real app, this would come from an API)
const products = [
    {
        id: 1,
        name: "Étoiles de Lune",
        description: "Bonbons gélifiés aux saveurs de fruits exotiques avec un cœur fondant qui brille dans l'obscurité",
        price: 12.99,
        category: "Bonbons",
        rating: 4.8,
        stock: 42,
        image: "https://via.placeholder.com/300x250/ff6b6b/ffffff?text=Étoiles+de+Lune"
    },
    {
        id: 2,
        name: "Trésors du Krishna",
        description: "Chocolats noirs 70% cacao fourrés à la ganache de mangue épicée et feuilles d'argent comestible",
        price: 24.50,
        category: "Chocolats",
        rating: 4.9,
        stock: 28,
        image: "https://via.placeholder.com/300x250/4ecdc4/ffffff?text=Trésors+du+Krishna"
    },
    {
        id: 3,
        name: "Nuages de Coton Magique",
        description: "Guimauves artisanales aux fleurs de cerisier qui changent de couleur en fonction de l'humeur",
        price: 9.99,
        category: "Guimauves",
        rating: 4.7,
        stock: 65,
        image: "https://via.placeholder.com/300x250/ff9a9e/ffffff?text=Nuages+de+Coton"
    },
    {
        id: 4,
        name: "Dragées Cosmiques",
        description: "Dragées aux saveurs inédites : nébuleuse de framboise, poussière d'étoile et essence de comète",
        price: 15.75,
        category: "Dragées",
        rating: 4.6,
        stock: 53,
        image: "https://via.placeholder.com/300x250/feca57/ffffff?text=Dragées+Cosmiques"
    },
    {
        id: 5,
        name: "Barres Énergie Solaire",
        description: "Barres énergétiques aux superfoods et cristaux comestibles pour une vitalité interstellaire",
        price: 11.25,
        category: "Barres énergétiques",
        rating: 4.5,
        stock: 37,
        image: "https://via.placeholder.com/300x250/ff6b6b/ffffff?text=Barres+Énergie"
    },
    {
        id: 6,
        name: "Lézards Géants Acidulés",
        description: "Bonbons gélifiés en forme de lézards avec un revêtement acidulé qui crépite sur la langue",
        price: 8.50,
        category: "Bonbons",
        rating: 4.4,
        stock: 71,
        image: "https://via.placeholder.com/300x250/4ecdc4/ffffff?text=Lézards+Acidulés"
    }
];

let cart = JSON.parse(localStorage.getItem('nikkyCart')) || [];
let favorites = JSON.parse(localStorage.getItem('nikkyFavorites')) || [];

// DOM Elements
const cartCount = document.getElementById('cart-count');
const favoriteCount = document.getElementById('favorite-count');
const searchInput = document.getElementById('search-input');
const searchOverlay = document.getElementById('search-overlay');
const searchBtn = document.getElementById('search-btn');
const searchClose = document.getElementById('search-close');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateFavoriteCount();

    // Add fade-in animations to elements
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el, index) => {
        el.classList.add(`delay-${Math.floor(index / 3)}`);
    });

    // Handle header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Search functionality
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.classList.add('active');
            setTimeout(() => {
                searchInput.focus();
            }, 300);
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });
    }

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
            }
        });
    }

    // Enhanced cart button animation
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // Enhanced favorite button animation
    const favoriteBtn = document.getElementById('favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            this.style.transform = 'scale(0.9) rotate(-15deg)';
            setTimeout(() => {
                this.style.transform = 'scale(1) rotate(0deg)';
            }, 150);
        });
    }

    // Product listing (if on catalog page)
    if (document.getElementById('products-grid')) {
        renderProducts(products);
    }

    // Product detail (if on product page)
    if (document.getElementById('product-detail')) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);
        if (product) {
            renderProductDetail(product);
        }
    }

    // Cart functionality
    updateCartUI();

    // Add hover sound effects simulation (visual feedback)
    addHoverEffects();
});

// Enhanced hover effects for better UX
function addHoverEffects() {
    // Add subtle lift effect to all interactive elements on hover
    const interactiveElements = document.querySelectorAll(
        '.btn-secondary, .btn-outline, .action-btn, .tab-btn, .faq-question, .social-link'
    );

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'translateY(-2px)';
            element.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translateY(0)';
            element.style.boxShadow = '';
        });

        // Add click ripple effect
        element.addEventListener('mousedown', (e) => {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size/2}px`;
            ripple.style.top = `${e.clientY - rect.top - size/2}px`;
            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Enhanced cart functionality with animations
function addToCartWithAnimation(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();

    // Animate cart icon
    const cartIcon = document.getElementById('cart-btn');
    if (cartIcon) {
        cartIcon.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            cartIcon.style.animation = '';
        }, 500);
    }

    showNotification(`${product.name} ajouté au panier !`);

    // Add product fly-to-cart animation
    animateProductToCart(productId);
}

function animateProductToCart(productId) {
    // This would animate the product image flying to cart icon
    // For simplicity, we'll use a subtle notification instead
    showNotification('Produit ajouté avec animation !');
}

// Update the existing addToCart function to use animations
function addToCart(productId) {
    addToCartWithAnimation(productId);
}

// Enhanced quantity buttons with better feedback
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();

            // Animate quantity change
            const quantityElement = document.querySelector(`.quantity-value[data-product-id="${productId}"]`);
            if (quantityElement) {
                quantityElement.style.animation = 'pulse 0.3s ease';
                setTimeout(() => {
                    quantityElement.style.animation = '';
                }, 300);
            }
        }
    }
}

// Enhanced cart UI with better animations
function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Votre panier est vide</h3>
                <p>Découvrez nos délicieuses friandises et ajoutez-les à votre panier !</p>
                <a href="catalog.html" class="btn-primary">Continuer vos achats</a>
            </div>
        `;
        cartTotal.textContent = "0,00 €";
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item fade-in-up" style="animation-delay: ${index * 0.1}s">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">${item.price.toFixed(2)} €</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" data-product-id="${item.id}">-</button>
                    <span class="quantity-value" data-product-id="${item.id}">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)" data-product-id="${item.id}">+</button>
                </div>
                <p class="cart-item-total">${(item.price * item.quantity).toFixed(2)} €</p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" style="transition: all 0.2s ease;">&times;</button>
        </div>
    `).join('');

    // Re-apply animations
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el, index) => {
        el.classList.add(`delay-${Math.floor(index / 3)}`);
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2) + " €";

    // Animate total change
    cartTotal.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        cartTotal.style.animation = '';
    }, 500);
}

// Functions
function updateCartCount() {
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function updateFavoriteCount() {
    if (favoriteCount) {
        favoriteCount.textContent = favorites.length;
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} ajouté au panier !`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('nikkyCart', JSON.stringify(cart));
}

function toggleFavorite(productId) {
    const index = favorites.indexOf(productId);
    if (index === -1) {
        favorites.push(productId);
        showNotification('Ajouté aux favoris !');
    } else {
        favorites.splice(index, 1);
        showNotification('Retiré des favoris');
    }

    localStorage.setItem('nikkyFavorites', JSON.stringify(favorites));
    updateFavoriteCount();

    // Update UI if on product detail page
    const favBtn = document.querySelector('.favorite-btn-detail');
    if (favBtn) {
        favBtn.classList.toggle('active', favorites.includes(productId));
    }
}

function isFavorite(productId) {
    return favorites.includes(productId);
}

function renderProducts(productList) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = productList.map(product => `
        <div class="product-card fade-in-up">
            <div class="product-image">
                ${product.stock < 5 ? '<span class="product-badge">Stock faible</span>' : ''}
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="product-category">${product.category}</span>
                <div class="product-rating">
                    <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
                    <span>${product.rating}/5</span>
                </div>
                <div class="product-price">${product.price.toFixed(2)} €</div>
                <div class="product-actions">
                    <button class="btn-outline" onclick="toggleFavorite(${product.id})">
                        ${isFavorite(product.id) ? '★' : '☆'} Favoris
                    </button>
                    <button class="btn-secondary" onclick="addToCart(${product.id})">
                        Ajouter au panier
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Re-apply animations
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el, index) => {
        el.classList.add(`delay-${Math.floor(index / 3)}`);
    });
}

function renderProductDetail(product) {
    const productDetail = document.getElementById('product-detail');
    if (!productDetail) return;

    productDetail.innerHTML = `
        <div class="product-detail-container">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-detail-badge">Nouveauté</div>
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <div class="product-detail-category">${product.category}</div>
                <div class="product-detail-rating">
                    <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
                    <span>${product.rating}/5 (${(product.rating * 20).toFixed(0)}% de satisfaction)</span>
                </div>
                <p class="product-detail-description">${product.description}</p>
                <div class="product-detail-price">${product.price.toFixed(2)} €</div>
                <div class="product-detail-stock">
                    <span class="stock-label">Stock disponible :</span>
                    <span class="stock-value ${product.stock < 10 ? 'low-stock' : ''}">${product.stock} unités</span>
                </div>
                <div class="product-detail-actions">
                    <button class="btn-outline favorite-btn-detail" onclick="toggleFavorite(${product.id})" ${isFavorite(product.id) ? 'class="active"' : ''}>
                        ${isFavorite(product.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    </button>
                    <button class="btn-secondary" onclick="addToCart(${product.id})">
                        Ajouter au panier
                    </button>
                </div>
            </div>
        </div>

        <div class="product-detail-tabs">
            <button class="tab-btn active" onclick="openTab(event, 'description')">Description</button>
            <button class="tab-btn" onclick="openTab(event, 'ingredients')">Ingrédients</button>
            <button class="tab-btn" onclick="openTab(event, 'avis')">Avis clients</button>
        </div>

        <div id="description" class="tab-content active">
            <h2>Description détaillée</h2>
            <p>${product.description}</p>
            <p><strong>Poids net :</strong> 100g</p>
            <p><strong>Conservation :</strong> À conserver au frais et au sec</p>
            <p><strong>Fabriqué en :</strong> France, dans notre atelier spécialisé</p>
        </div>

        <div id="ingredients" class="tab-content">
            <h2>Ingrédients</h2>
            <ul>
                <li>Sucre de canne biologique</li>
                <li>Sirop de glucose</li>
                <li>Gélatine végétale (agar-agar)</li>
                <li>Arômes naturels de fruits</li>
                <li>Colorants naturels (betterave, spiruline, curcuma)</li>
                <li>Acide citrique</li>
                <li>Éclats d'or comestible 24k (varie selon le produit)</li>
            </ul>
            <p><strong>Allergènes :</strong> Peut contenir des traces de fruits à coque et de lait</p>
        </div>

        <div id="avis" class="tab-content">
            <h2>Avis clients</h2>
            <div class="testimonials-grid">
                <div class="testimonial-card fade-in-up">
                    <p class="testimonial-text">"Une expérience gustative hors du commun ! Les étoiles de lune sont absolument magiques."</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <img src="https://via.placeholder.com/60x60/ff6b6b/ffffff?text=A" alt="">
                        </div>
                        <div class="author-info">
                            <h4>Amélie D.</h4>
                            <p>Paris, France • ⭐⭐⭐⭐⭐</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card fade-in-up delay-1">
                    <p class="testimonial-text">"Je suis totalement addict ! La qualité est exceptionnelle et l'embranding est magnifique."</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <img src="https://via.placeholder.com/60x60/4ecdc4/ffffff?text=B" alt="">
                        </div>
                        <div class="author-info">
                            <h4>Thomas L.</h4>
                            <p>Lyon, France • ⭐⭐⭐⭐⭐</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card fade-in-up delay-2">
                    <p class="testimonial-text">"Offert en cadeau, cela a fait un énorme succès. Tout le monde veut connaître la marque !"</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <img src="https://via.placeholder.com/60x60/feca57/ffffff?text=C" alt="">
                        </div>
                        <div class="author-info">
                            <h4>Sophie M.</h4>
                            <p>Marseille, France • ⭐⭐⭐⭐⭐</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function openTab(evt, tabName) {
    const tabcontent = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }

    const tablinks = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Votre panier est vide</h3>
                <p>Découvrez nos délicieuses friandises et ajoutez-les à votre panier !</p>
                <a href="catalog.html" class="btn-primary">Continuer vos achats</a>
            </div>
        `;
        cartTotal.textContent = "0,00 €";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">${item.price.toFixed(2)} €</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <p class="cart-item-total">${(item.price * item.quantity).toFixed(2)} €</p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">&times;</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2) + " €";
}

function showNotification(message) {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;

    // Add to document
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification styles to head
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 24px;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        font-size: 1rem;
    }

    .notification.show {
        opacity: 1;
        transform: translateY(0);
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .notification-content i {
        font-size: 1.5rem;
    }

    .tab-content {
        display: none;
        padding: 2rem 0;
        animation: fadeIn 0.5s ease;
    }

    .tab-content.active {
        display: block;
    }

    .tab-btn {
        background: none;
        border: none;
        padding: 1rem 2rem;
        font-size: 1.1rem;
        cursor: pointer;
        position: relative;
        color: #666;
        transition: all 0.3s ease;
    }

    .tab-btn.active {
        color: #333;
        font-weight: 600;
    }

    .tab-btn.active::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: linear-gradient(135deg, #ff6b6b, #4ecdc4);
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .cart-item {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        padding: 1.5rem;
        border-bottom: 1px solid #eee;
    }

    .cart-item-image img {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 12px;
    }

    .cart-item-info {
        flex: 1;
    }

    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin: 0.5rem 0;
    }

    .quantity-btn {
        width: 30px;
        height: 30px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .quantity-value {
        min-width: 25px;
        text-align: center;
        font-weight: 600;
    }

    .cart-item-remove {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: #999;
        cursor: pointer;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .cart-item-remove:hover {
        color: #ff6b6b;
    }

    .empty-cart {
        text-align: center;
        padding: 3rem;
    }

    .empty-cart h3 {
        margin-bottom: 1rem;
        color: #333;
    }

    .empty-cart p {
        color: #666;
        margin-bottom: 2rem;
    }

    .product-detail-container {
        display: flex;
        gap: 3rem;
        margin-bottom: 3rem;
    }

    .product-detail-image {
        flex: 1;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }

    .product-detail-image img {
        width: 100%;
        height: auto;
        display: block;
    }

    .product-detail-badge {
        position: absolute;
        top: 20px;
        left: 20px;
        background: rgba(255, 107, 107, 0.9);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 30px;
        font-size: 0.9rem;
        font-weight: 600;
    }

    .product-detail-info {
        flex: 1;
    }

    .product-detail-description {
        margin: 1.5rem 0;
        color: #555;
        line-height: 1.7;
    }

    .product-detail-price {
        font-size: 2.2rem;
        font-weight: 700;
        color: #ff6b6b;
        margin: 1.5rem 0;
    }

    .product-detail-stock {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin: 1.5rem 0;
        font-size: 1.1rem;
    }

    .stock-label {
        color: #666;
    }

    .stock-value {
        font-weight: 600;
    }

    .stock-value.low-stock {
        color: #ff6b6b;
        animation: pulse 2s infinite;
    }

    @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.5; }
        100% { opacity: 1; }
    }

    .product-detail-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
    }

    .favorite-btn-detail {
        flex: 1;
    }

    .product-detail-tabs {
        display: flex;
        border-bottom: 1px solid #eee;
        margin-bottom: 2rem;
    }

    .product-detail-tabs .tab-btn {
        padding: 1rem 1.5rem;
        border-bottom: 3px solid transparent;
    }

    .product-detail-tabs .tab-btn.active {
        border-bottom-color: #ff6b6b;
        color: #ff6b6b;
    }
`;
document.head.appendChild(style);