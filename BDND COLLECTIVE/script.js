// ===========================
// BDND Collective - JavaScript
// Luxury Artificial Flowers
// ===========================

// Products Data Array
const products = [
    {
        id: 1,
        name: 'Eternal Rose',
        description: 'Timeless beauty in deep crimson, handcrafted with premium silk',
        price: 2499,
        image: 'https://th.bing.com/th/id/OIP.mMEo07jUwaMvwMJkORoL8AHaHa?w=197&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    {
        id: 2,
        name: 'Crystal Lily',
        description: 'Elegant white lilies with crystal dewdrops, perfect for luxury spaces',
        price: 3199,
        image: 'https://th.bing.com/th/id/OIP.uORmxf65CzhjUEPpSiF-1gAAAA?w=270&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    {
        id: 3,
        name: 'Royal Bouquet',
        description: 'Mixed arrangement of premium artificial flowers in gold vase',
        price: 4499,
        image: 'https://th.bing.com/th/id/OIP.hp9R9N5B5Q7KMRlSlpCoWAAAAA?w=209&h=150&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    {
        id: 4,
        name: 'Golden Orchid',
        description: 'Rare golden orchids in premium ceramic pot, statement piece',
        price: 5999,
        image: 'https://th.bing.com/th/id/OIP.mPGQ-iKGtOg5f5MnbgNrmwHaFs?w=226&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    {
        id: 5,
        name: 'Peony Paradise',
        description: 'Soft pink peonies arranged in crystal vase, romantic elegance',
        price: 3799,
        image: 'https://th.bing.com/th/id/OIP.ummZvGwWOd8w1zcDOHmvGgHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    {
        id: 6,
        name: 'Sunflower Delight',
        description: 'Vibrant sunflowers that bring eternal sunshine to any room',
        price: 2899,
        image: 'https://th.bing.com/th/id/OIP.4jZWmx5goisc5yyMMDZyzwHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    // {
    //     id: 7,
    //     name: 'Lavender Dreams',
    //     description: 'Soothing lavender stems in rustic basket, calming presence',
    //     price: 2699,
    //     image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400&h=300&fit=crop'
    // },
    // {
    //     id: 8,
    //     name: 'Tulip Treasure',
    //     description: 'Dutch tulips in vibrant colors, spring collection masterpiece',
    //     price: 3299,
    //     image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400&h=300&fit=crop'
    // }
];

// Shopping Cart Array
let cart = [];

// ============ PRODUCTS FUNCTIONS ============

// Render Products on Page
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">₹${product.price.toLocaleString()}</div>
            <div class="stars">⭐⭐⭐⭐⭐</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                🛒 Add to Cart
            </button>
        </div>
    `).join('');
}

// ============ CART FUNCTIONS ============

// Add Product to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    openCart();
}

// Update Cart Display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Calculate total items
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Calculate total price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update cart count badge
    cartCount.textContent = totalItems;
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #999;">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div style="flex: 1;">
                    <div style="font-weight: 600;">${item.name}</div>
                    <div style="color: #d4a574; font-weight: 700;">₹${item.price.toLocaleString()}</div>
                    <div style="color: #666; font-size: 0.9rem;">Quantity: ${item.quantity}</div>
                </div>
            </div>
        `).join('');
    }
    
    // Update total price
    cartTotal.textContent = totalPrice.toLocaleString();
}

// Open Cart Modal
function openCart() {
    document.getElementById('cartModal').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
}

// Close Cart Modal
function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
}

// ============ GALLERY SLIDER FUNCTIONS ============

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Create Dots for Slider
function createDots() {
    const dotsContainer = document.getElementById('dots');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.className = i === 0 ? 'dot active' : 'dot';
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
}

// Show Specific Slide
function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + totalSlides) % totalSlides;
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.dot')[currentSlide].classList.add('active');
}

// Change Slide (Next/Previous)
function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Go to Specific Slide
function goToSlide(n) {
    showSlide(n);
}

// Auto Slide (Every 4 seconds)
setInterval(() => {
    changeSlide(1);
}, 4000);

// ============ NAVIGATION FUNCTIONS ============

// Smooth Scroll to Section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

// ============ CONTACT FORM ============

// Handle Contact Form Submit
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success message
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'block';
            
            // Reset form
            this.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        });
    }
});

// ============ NAVBAR SCROLL EFFECT ============

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 5px 30px rgba(0,0,0,0.1)';
    }
});

// ============ INITIALIZE ON PAGE LOAD ============

// When page loads, run these functions
renderProducts();  // Show all products
createDots();      // Create slider dots
updateCart();      // Update cart display

console.log('🌸 BDND Collective Website Loaded Successfully!');