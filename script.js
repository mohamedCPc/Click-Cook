// ============================================
// HAMBURGER MENU FUNCTIONALITY
// ============================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Toggle menu on hamburger click
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        
        // Reset hamburger animation
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ============================================
// MENU CATEGORY SWITCHING
// ============================================

const categoryButtons = document.querySelectorAll('.category-btn');
const menuCategories = document.querySelectorAll('.menu-category');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Hide all menu categories
        menuCategories.forEach(cat => cat.classList.remove('active'));
        
        // Show selected menu category
        const selectedCategory = document.querySelector(`.menu-category[data-category="${category}"]`);
        if (selectedCategory) {
            selectedCategory.classList.add('active');
        }
    });
});

// ============================================
// MODAL MANAGEMENT
// ============================================

const reservationModal = document.getElementById('reservationModal');
const orderModal = document.getElementById('orderModal');
const contactModal = document.getElementById('contactModal');

// Close modals when clicking close button
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', (e) => {
        e.target.closest('.modal').classList.remove('active');
    });
});

// Close modals when clicking outside content
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ============================================
// RESERVATION BUTTON & FORM
// ============================================

// Get all Reserve Now buttons
document.querySelectorAll('.cta-btn').forEach(btn => {
    if (btn.textContent.includes('Reserve')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            reservationModal.classList.add('active');
        });
    }
});

// Handle reservation form submission
document.getElementById('reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('resName').value;
    const email = document.getElementById('resEmail').value;
    const phone = document.getElementById('resPhone').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    
    // Validate form
    if (!name || !email || !phone || !date || !time || !guests) {
        alert('Please fill in all fields');
        return;
    }
    
    // Format date
    const reservationDate = new Date(date).toLocaleDateString();
    
    // Success message
    alert(`✅ Reservation Confirmed!\n\nName: ${name}\nDate: ${reservationDate}\nTime: ${time}\nGuests: ${guests}\n\nA confirmation email will be sent to ${email}`);
    
    // Log reservation (can be sent to server)
    console.log({
        type: 'reservation',
        name,
        email,
        phone,
        date: reservationDate,
        time,
        guests,
        timestamp: new Date().toISOString()
    });
    
    // Reset form and close modal
    document.getElementById('reservationForm').reset();
    reservationModal.classList.remove('active');
});

// ============================================
// ORDER FUNCTIONALITY & CART
// ============================================

let cart = JSON.parse(localStorage.getItem('bellacucinaCart')) || [];

// Add item to cart
function addItemToCart(itemName, price) {
    const item = {
        id: Date.now(),
        name: itemName,
        price: price,
        quantity: 1
    };
    
    // Check if item already in cart
    const existingItem = cart.find(i => i.name === itemName);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(item);
    }
    
    // Save to localStorage
    localStorage.setItem('bellacucinaCart', JSON.stringify(cart));
    
    // Show confirmation
    showNotification(`✅ ${itemName} added to cart!`);
    
    // Update cart display if modal is open
    updateCartDisplay();
}

// Remove item from cart
function removeItemFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('bellacucinaCart', JSON.stringify(cart));
    updateCartDisplay();
}

// Update cart display in modal
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const totalAmount = document.getElementById('totalAmount');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: #999;">No items in cart</p>';
        cartTotal.style.display = 'none';
    } else {
        let html = '';
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `
                <div class="cart-item">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal.toFixed(2)}</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeItemFromCart(${item.id})">Remove</button>
                </div>
            `;
        });
        
        cartItemsContainer.innerHTML = html;
        totalAmount.textContent = total.toFixed(2);
        cartTotal.style.display = 'block';
    }
}

// Order button
document.querySelectorAll('.cta-btn-large').forEach(btn => {
    if (btn.textContent.includes('Order')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            updateCartDisplay();
            orderModal.classList.add('active');
        });
    }
});

// Handle order form submission
document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Please add items to your cart first');
        return;
    }
    
    const name = document.getElementById('orderName').value;
    const email = document.getElementById('orderEmail').value;
    const phone = document.getElementById('orderPhone').value;
    const address = document.getElementById('orderAddress').value;
    const deliveryTime = document.getElementById('deliveryTime').value;
    
    // Validate
    if (!name || !email || !phone || !address || !deliveryTime) {
        alert('Please fill in all fields');
        return;
    }
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Format order details
    const orderDetails = cart.map(item => `${item.name} x${item.quantity}`).join(', ');
    
    // Success message
    alert(`✅ Order Placed Successfully!\n\nOrder Total: $${total.toFixed(2)}\nItems: ${orderDetails}\nDelivery to: ${address}\nEstimated Time: ${deliveryTime}\n\nConfirmation sent to ${email}`);
    
    // Log order
    console.log({
        type: 'order',
        name,
        email,
        phone,
        address,
        deliveryTime,
        items: cart,
        total,
        timestamp: new Date().toISOString()
    });
    
    // Clear cart
    cart = [];
    localStorage.setItem('bellacucinaCart', JSON.stringify(cart));
    
    // Reset form and close modal
    document.getElementById('orderForm').reset();
    document.getElementById('cartItems').innerHTML = '<p style="text-align: center; color: #999;">No items in cart</p>';
    document.getElementById('cartTotal').style.display = 'none';
    orderModal.classList.remove('active');
});

// ============================================
// CONTACT FORM
// ============================================

// Social links click handler
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        contactModal.classList.add('active');
    });
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    // Success message
    alert(`✅ Message Sent!\n\nWe've received your message and will respond within 24 hours.\n\nMessage Details:\nName: ${name}\nSubject: ${subject}\n\nThank you!`);
    
    // Log contact
    console.log({
        type: 'contact',
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
    });
    
    // Reset and close
    document.getElementById('contactForm').reset();
    contactModal.classList.remove('active');
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

const scrollButton = document.createElement('button');
scrollButton.innerHTML = '↑';
scrollButton.className = 'scroll-to-top';
scrollButton.style.cssText = `
    display: none;
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 24px;
    cursor: pointer;
    z-index: 99;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollButton.style.display = 'flex';
        scrollButton.style.alignItems = 'center';
        scrollButton.style.justifyContent = 'center';
    } else {
        scrollButton.style.display = 'none';
    }
});

scrollButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// PAGE LOAD ANIMATIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.animation = `fadeIn ${0.5 + index * 0.1}s ease-in-out forwards`;
        item.style.opacity = '0';
    });
    
    // Initialize cart display
    updateCartDisplay();
});

// ============================================
// RESPONSIVE BEHAVIOR
// ============================================

window.addEventListener('resize', () => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // Escape key to close modals
    if (e.key === 'Escape') {
        reservationModal.classList.remove('active');
        orderModal.classList.remove('active');
        contactModal.classList.remove('active');
    }
});

// ============================================
// ANALYTICS TRACKING
// ============================================

function trackEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
}

categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('menu_category_selected', {
            category: this.getAttribute('data-category'),
            timestamp: new Date().toISOString()
        });
    });
});

