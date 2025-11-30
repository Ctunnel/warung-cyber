// Data Management
let products = [
    {
        id: 1,
        name: 'SSH SG',
        category: 'premium',
        features: ['Support SSL', 'SNI'],
        prices: [
            { duration: '15 hari', price: 5000 },
            { duration: '30 hari', price: 10000 }
        ]
    },
    {
        id: 2,
        name: 'VMESS SG',
        category: 'premium',
        features: ['Support TLS', 'NTLS', 'GRPC', 'Support Willcard'],
        prices: [
            { duration: '15 hari', price: 5000 },
            { duration: '30 hari', price: 10000 }
        ]
    },
    {
        id: 3,
        name: 'VLESS SG',
        category: 'premium',
        features: ['Support TLS', 'NTLS', 'GRPC', 'Support Willcard'],
        prices: [
            { duration: '15 hari', price: 5000 },
            { duration: '30 hari', price: 10000 }
        ]
    },
    {
        id: 4,
        name: 'TROJAN SG',
        category: 'premium',
        features: ['Support TLS', 'NTLS', 'GRPC', 'Support Willcard'],
        prices: [
            { duration: '15 hari', price: 5000 },
            { duration: '30 hari', price: 10000 }
        ]
    },
    {
        id: 5,
        name: 'SSH ID',
        category: 'premium',
        features: ['Support SSL', 'SNI', 'UDP'],
        prices: [
            { duration: '15 hari', price: 6000 },
            { duration: '30 hari', price: 12000 }
        ]
    },
    {
        id: 6,
        name: 'VMESS ID-NEVA',
        category: 'premium',
        features: ['Support TLS', 'NTLS', 'GRPC', 'Support Willcard'],
        prices: [
            { duration: '15 hari', price: 6000 },
            { duration: '30 hari', price: 12000 }
        ]
    },
    {
        id: 7,
        name: 'VLESS ID-NEVA',
        category: 'premium',
        features: ['Support TLS', 'NTLS', 'GRPC', 'Support Willcard'],
        prices: [
            { duration: '15 hari', price: 6000 },
            { duration: '30 hari', price: 12000 }
        ]
    },
    {
        id: 8,
        name: 'TROJAN ID-NEVA',
        category: 'premium',
        features: ['Support TLS', 'NTLS', 'GRPC', 'Support Willcard'],
        prices: [
            { duration: '15 hari', price: 6000 },
            { duration: '30 hari', price: 12000 }
        ]
    },
    {
        id: 9,
        name: 'UDP-ZIVPN',
        category: 'premium',
        features: ['Speed Stabil', 'Akun Khusus', 'Kualitas Super Premium'],
        prices: [
            { duration: '15 hari', price: 8000 },
            { duration: '30 hari', price: 15000 }
        ],
        badge: 'Premium'
    }
];

let cart = [];
let currentFilter = 'all';
let isAdminLoggedIn = false;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadCartFromStorage();
    updateCartUI();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Admin login form
    document.getElementById('adminLoginForm').addEventListener('submit', handleAdminLogin);
    
    // Settings form
    document.getElementById('settingsForm').addEventListener('submit', handleSettingsSave);
    
    // Review form
    document.getElementById('reviewForm').addEventListener('submit', handleReviewSubmit);
    
    // Checkout form
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
    
    // Navigation smooth scroll
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
}

// Cart Functions
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

function addToCart(productName, price, duration = '') {
    const existingItem = cart.find(item => 
        item.name === productName && item.duration === duration
    );
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: productName,
            price: price,
            duration: duration,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    showToast('Produk ditambahkan ke keranjang', 'success');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage();
    updateCartUI();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        saveCartToStorage();
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.duration ? item.duration + ' - ' : ''}Rp ${item.price.toLocaleString('id-ID')}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                <button class="quantity-btn" onclick="removeFromCart(${index})" style="background: #e74c3c; margin-left: 0.5rem;">×</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartCount.textContent = count;
    cartTotal.textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function saveCartToStorage() {
    localStorage.setItem('cyberTunnelCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cyberTunnelCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Product Functions
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const pricesHtml = product.prices.map(price => `
        <div class="price-option">
            <span>${price.duration}</span>
            <span>Rp ${price.price.toLocaleString('id-ID')}</span>
        </div>
    `).join('');
    
    card.innerHTML = `
        <div class="product-header">
            <div class="product-name">${product.name}</div>
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        </div>
        <div class="product-features">
            ${product.features.map(feature => `<span>${feature}</span>`).join('')}
        </div>
        <div class="product-price">
            ${pricesHtml}
        </div>
        <div class="product-actions">
            ${product.prices.map(price => `
                <button class="btn btn-primary" onclick="addToCart('${product.name}', ${price.price}, '${price.duration}')">
                    ${price.duration}
                </button>
            `).join('')}
        </div>
    `;
    
    return card;
}

function filterProducts(filter) {
    currentFilter = filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadProducts();
}

// Admin Functions
function handleAdminLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    if (username === 'fanaya' && password === 'fanaya') {
        isAdminLoggedIn = true;
        closeAdminModal();
        showAdminPanel();
        showToast('Login berhasil', 'success');
    } else {
        showToast('Username atau password salah', 'error');
    }
}

function showAdminPanel() {
    document.getElementById('adminPanel').style.display = 'block';
    loadAdminProducts();
}

function closeAdminPanel() {
    document.getElementById('adminPanel').style.display = 'none';
    isAdminLoggedIn = false;
}

function logoutAdmin() {
    isAdminLoggedIn = false;
    closeAdminPanel();
    showToast('Logout berhasil', 'info');
}

function loadAdminProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'admin-product-item';
        productItem.innerHTML = `
            <div>
                <strong>${product.name}</strong>
                <div style="font-size: 0.9rem; color: #666;">
                    ${product.features.join(', ')}
                </div>
            </div>
            <div class="admin-product-actions">
                <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProduct(${product.id})">Hapus</button>
            </div>
        `;
        productList.appendChild(productItem);
    });
}

function showAddProductForm() {
    // This would open a form to add new products
    // For simplicity, showing a prompt
    const name = prompt('Nama produk:');
    if (!name) return;
    
    const features = prompt('Fitur (pisahkan dengan koma):');
    if (!features) return;
    
    const price15 = prompt('Harga 15 hari:');
    if (!price15) return;
    
    const price30 = prompt('Harga 30 hari:');
    if (!price30) return;
    
    const newProduct = {
        id: products.length + 1,
        name: name,
        category: 'premium',
        features: features.split(',').map(f => f.trim()),
        prices: [
            { duration: '15 hari', price: parseInt(price15) },
            { duration: '30 hari', price: parseInt(price30) }
        ]
    };
    
    products.push(newProduct);
    loadAdminProducts();
    loadProducts();
    showToast('Produk berhasil ditambahkan', 'success');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const newName = prompt('Nama produk:', product.name);
    if (!newName) return;
    
    product.name = newName;
    loadAdminProducts();
    loadProducts();
    showToast('Produk berhasil diupdate', 'success');
}

function deleteProduct(id) {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
        products = products.filter(p => p.id !== id);
        loadAdminProducts();
        loadProducts();
        showToast('Produk berhasil dihapus', 'success');
    }
}

function handleSettingsSave(e) {
    e.preventDefault();
    
    const settings = {
        whatsapp: document.getElementById('whatsappContact').value,
        telegram: document.getElementById('telegramLink').value,
        saluran: document.getElementById('saluranLink').value,
        testimony: document.getElementById('testimonyLink').value
    };
    
    localStorage.setItem('cyberTunnelSettings', JSON.stringify(settings));
    showToast('Pengaturan berhasil disimpan', 'success');
}

// Checkout Functions
function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('Keranjang belanja kosong', 'error');
        return;
    }
    
    showCheckoutModal();
}

function showCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    const orderSummary = document.getElementById('orderSummary');
    
    let total = 0;
    let summaryHtml = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        summaryHtml += `
            <div class="order-item">
                <span>${item.name} ${item.duration ? '(' + item.duration + ')' : ''} x ${item.quantity}</span>
                <span>Rp ${itemTotal.toLocaleString('id-ID')}</span>
            </div>
        `;
    });
    
    summaryHtml += `
        <div class="order-total">
            <span>Total:</span>
            <span>Rp ${total.toLocaleString('id-ID')}</span>
        </div>
    `;
    
    orderSummary.innerHTML = summaryHtml;
    modal.style.display = 'block';
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function handleCheckout(e) {
    e.preventDefault();
    
    const name = document.getElementById('customerName').value;
    const address = document.getElementById('customerAddress').value;
    const phone = document.getElementById('customerPhone').value;
    
    let message = `*PEMESANAN BARU - CYBER TUNNEL STORE*\n\n`;
    message += `*Data Pelanggan:*\n`;
    message += `Nama: ${name}\n`;
    message += `Alamat: ${address}\n`;
    message += `No. HP: ${phone}\n\n`;
    message += `*Pesanan:*\n`;
    
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `- ${item.name} ${item.duration ? '(' + item.duration + ')' : ''} x ${item.quantity} = Rp ${itemTotal.toLocaleString('id-ID')}\n`;
    });
    
    message += `\n*Total: Rp ${total.toLocaleString('id-ID')}*\n\n`;
    message += `Silakan lakukan pembayaran dan konfirmasi pesanan Anda.\n`;
    message += `Terima kasih telah berbelanja di CYBER TUNNEL STORE!`;
    
    const whatsappUrl = `https://wa.me/6287816665405?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after successful checkout
    cart = [];
    saveCartToStorage();
    updateCartUI();
    closeCheckoutModal();
    toggleCart();
    
    showToast('Pesanan berhasil dikirim ke WhatsApp', 'success');
}

// Review Functions
function handleReviewSubmit(e) {
    e.preventDefault();
    
    const product = document.getElementById('reviewProduct').value;
    const email = document.getElementById('reviewEmail').value;
    const review = document.getElementById('reviewText').value;
    
    const reviewData = {
        product: product,
        email: email,
        review: review,
        date: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, this would be sent to a server)
    let reviews = JSON.parse(localStorage.getItem('cyberTunnelReviews') || '[]');
    reviews.push(reviewData);
    localStorage.setItem('cyberTunnelReviews', JSON.stringify(reviews));
    
    // Send email (in real app, this would be handled by a backend)
    const emailSubject = `Ulasan Baru - ${product}`;
    const emailBody = `Produk: ${product}\nEmail: ${email}\nUlasan: ${review}`;
    
    // For demo, we'll just show a success message
    showToast('Ulasan berhasil dikirim. Terima kasih!', 'success');
    
    // Reset form
    document.getElementById('reviewForm').reset();
}

// Config Download Functions
function downloadConfig(configName) {
    // In a real application, this would download actual config files
    // For demo purposes, we'll redirect to the specified URL
    const downloadUrls = {
        'XL EDUKASI': 'https://sfilemob.com',
        'XL Conference': 'https://sfilemob.com',
        'Pro Campion': 'https://sfilemob.com',
        'UDP': 'https://sfilemob.com',
        'AXIS MUSIK': 'https://sfilemob.com',
        'AXIS VIDIO': 'https://sfilemob.com'
    };
    
    const url = downloadUrls[configName] || 'https://sfilemob.com';
    window.open(url, '_blank');
    showToast(`Mengunduh config ${configName}...`, 'info');
}

// Modal Functions
function closeAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
}

// Toast Notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Settings Management
function loadSettings() {
    const savedSettings = localStorage.getItem('cyberTunnelSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        document.getElementById('whatsappContact').value = settings.whatsapp || '6287816665405';
        document.getElementById('telegramLink').value = settings.telegram || 'https://t.me/cyber_tunneell';
        document.getElementById('saluranLink').value = settings.saluran || 'https://saluran.ctvpn.site';
        document.getElementById('testimonyLink').value = settings.testimony || 'https://testimony.tcvpn.site';
    }
}

// Initialize settings on page load
loadSettings();

// Check if admin link is clicked
document.addEventListener('DOMContentLoaded', function() {
    const adminLink = document.querySelector('a[href="#admin"]');
    if (adminLink) {
        adminLink.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('adminModal').style.display = 'block';
        });
    }
});

// Close modal when clicking outside
window.onclick = function(event) {
    const adminModal = document.getElementById('adminModal');
    const checkoutModal = document.getElementById('checkoutModal');
    
    if (event.target === adminModal) {
        adminModal.style.display = 'none';
    }
    if (event.target === checkoutModal) {
        checkoutModal.style.display = 'none';
    }
}

// Add smooth scroll behavior for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
});

// Add scroll to top button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    document.body.appendChild(button);
}

// Initialize scroll to top button
createScrollToTopButton();