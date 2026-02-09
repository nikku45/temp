// Splash screen handling
window.addEventListener('load', function() {
    const bookSplash = document.getElementById('book-splash');
    
    // Hide splash screen after animation completes (3.5 seconds)
    setTimeout(() => {
        bookSplash.style.display = 'none';
    }, 3500);
    
    // Hide body overflow initially to prevent scrolling during splash
    document.body.style.overflow = 'hidden';
    
    // Re-enable scrolling after splash
    setTimeout(() => {
        document.body.style.overflow = 'auto';
    }, 3500);
});

// Book data - Using Unsplash images
const books = [
    {
        id: 1,
        title: "The Silent Echo",
        author: "Elena Rodriguez",
        price: 24.99,
        rating: 4.5,
        category: "fiction",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "A gripping novel about love, loss, and the secrets that bind a family together."
    },
    {
        id: 2,
        title: "Cosmic Wanderer",
        author: "Marcus Chen",
        price: 19.99,
        rating: 4.8,
        category: "sci-fi",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "An epic space adventure that explores the boundaries of human existence."
    },
    {
        id: 3,
        title: "The Mindful Path",
        author: "Dr. Sarah Johnson",
        price: 29.99,
        rating: 4.3,
        category: "non-fiction",
        image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "A practical guide to mindfulness and mental well-being in the modern world."
    },
    {
        id: 4,
        title: "Echoes of Yesterday",
        author: "Robert Fitzgerald",
        price: 22.50,
        rating: 4.7,
        category: "fiction",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1098&q=80",
        description: "A historical fiction that takes you back to the roaring twenties."
    },
    {
        id: 5,
        title: "Quantum Realms",
        author: "Dr. Alexei Petrov",
        price: 34.99,
        rating: 4.9,
        category: "sci-fi",
        image: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "Exploring the fascinating world of quantum physics through narrative."
    },
    {
        id: 6,
        title: "Wilderness Tales",
        author: "Emma Wilson",
        price: 18.99,
        rating: 4.4,
        category: "non-fiction",
        image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "A collection of true stories from the world's most remote wilderness areas."
    },
    {
        id: 7,
        title: "The Last Monarch",
        author: "Isabella Martinez",
        price: 27.99,
        rating: 4.6,
        category: "fiction",
        image: "https://images.unsplash.com/photo-1544716278-e513176f20b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "A royal drama set in a fictional European kingdom on the brink of revolution."
    },
    {
        id: 8,
        title: "Steve Jobs: The Biography",
        author: "Walter Isaacson",
        price: 32.99,
        rating: 4.8,
        category: "biography",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1112&q=80",
        description: "The exclusive biography of Apple's visionary co-founder."
    }
];

// Shopping cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';

// DOM Elements
const bookContainer = document.getElementById('book-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartToggle = document.getElementById('cart-toggle');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const emptyCart = document.getElementById('empty-cart');
const cartCount = document.querySelector('.cart-count');
const totalAmount = document.querySelector('.total-amount');
const checkoutBtn = document.getElementById('checkout-btn');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
const reviewForm = document.getElementById('reviewForm');
const starsInput = document.querySelectorAll('.stars-input i');
const ratingValue = document.getElementById('ratingValue');

// Notification Modal Elements
const notificationModal = document.getElementById('notification-modal');
const notificationTitle = document.getElementById('notification-title');
const notificationMessage = document.getElementById('notification-message');
const notificationIcon = document.getElementById('notification-icon');
const notificationCloseBtn = document.getElementById('notification-close-btn');

// Payment Modal Elements
const paymentModal = document.getElementById('payment-modal');
const closePaymentBtn = document.getElementById('close-payment');
const cancelPaymentBtn = document.getElementById('cancel-payment');
const payNowBtn = document.getElementById('pay-now-btn');
const paymentMethodRadios = document.querySelectorAll('input[name="payment-method"]');
const cardForm = document.getElementById('card-form');
const upiForm = document.getElementById('upi-form');
const walletForm = document.getElementById('wallet-form');
const walletBtns = document.querySelectorAll('.wallet-btn');
const subtotalAmount = document.getElementById('subtotal-amount');
const totalPaymentAmount = document.getElementById('total-payment-amount');

// Book Detail Modal Elements
const bookDetailModal = document.getElementById('book-detail-modal');
const detailOverlay = document.getElementById('detail-overlay');
const detailClose = document.getElementById('detail-close');
const detailMainImage = document.getElementById('detail-main-image');
const prevImageBtn = document.getElementById('prev-image');
const nextImageBtn = document.getElementById('next-image');
const currentImageSpan = document.getElementById('current-image');
const totalImagesSpan = document.getElementById('total-images');
const detailQuantity = document.getElementById('detail-quantity');
const qtyIncreaseBtn = document.getElementById('qty-increase');
const qtyDecreaseBtn = document.getElementById('qty-decrease');
const detailAddToCartBtn = document.getElementById('detail-add-to-cart');
const detailBuyNowBtn = document.getElementById('detail-buy-now');

// Image gallery state
let currentImageIndex = 0;
let bookImages = [];
let currentDetailBook = null;

// Generate multiple book cover images (different angles)
function generateBookImages(bookId) {
    const baseUrl = 'https://images.unsplash.com/photo-1';
    const imageIds = [
        '544947950-fa07a98d237f',
        '507886257-69a6e6dd6a78',
        '521984200-5e0a9c53e5b9',
        '476114156-4e888f9bf13e',
        '543002502-a3a0b87ea0e5'
    ];
    
    return imageIds.map((id, idx) => ({
        url: `${baseUrl}${id}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`,
        alt: `Book Cover ${idx + 1}`
    }));
}

// Show book detail modal
function showBookDetail(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    currentDetailBook = book;
    bookImages = generateBookImages(bookId);
    currentImageIndex = 0;
    
    // Update modal content
    detailMainImage.src = bookImages[0].url;
    detailMainImage.alt = bookImages[0].alt;
    
    document.getElementById('detail-title').textContent = book.title;
    document.getElementById('detail-author').textContent = `by ${book.author}`;
    document.getElementById('detail-price').textContent = `$${book.price.toFixed(2)}`;
    document.getElementById('detail-rating-value').textContent = book.rating;
    document.getElementById('detail-description').textContent = book.description;
    document.getElementById('detail-category').textContent = book.category.charAt(0).toUpperCase() + book.category.slice(1);
    document.getElementById('detail-pages').textContent = Math.floor(Math.random() * 200) + 250;
    
    // Update stars
    document.getElementById('detail-stars').innerHTML = getStarRating(book.rating);
    
    // Update gallery counters
    currentImageSpan.textContent = currentImageIndex + 1;
    totalImagesSpan.textContent = bookImages.length;
    
    // Reset quantity
    detailQuantity.value = 1;
    
    // Show modal
    bookDetailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close book detail modal
function closeBookDetail() {
    bookDetailModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentImageIndex = 0;
    bookImages = [];
    currentDetailBook = null;
}

// Update image gallery
function updateGalleryImage() {
    if (bookImages.length > 0) {
        detailMainImage.src = bookImages[currentImageIndex].url;
        currentImageSpan.textContent = currentImageIndex + 1;
    }
}

// Next image
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % bookImages.length;
    updateGalleryImage();
}

// Previous image
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + bookImages.length) % bookImages.length;
    updateGalleryImage();
}

// Gallery event listeners
prevImageBtn.addEventListener('click', prevImage);
nextImageBtn.addEventListener('click', nextImage);

// Quantity controls
qtyIncreaseBtn.addEventListener('click', () => {
    const qty = parseInt(detailQuantity.value);
    if (qty < 10) detailQuantity.value = qty + 1;
});

qtyDecreaseBtn.addEventListener('click', () => {
    const qty = parseInt(detailQuantity.value);
    if (qty > 1) detailQuantity.value = qty - 1;
});

// Close modal handlers
detailClose.addEventListener('click', closeBookDetail);
detailOverlay.addEventListener('click', closeBookDetail);

// Add to cart from detail view
detailAddToCartBtn.addEventListener('click', () => {
    if (!currentDetailBook) return;
    
    const quantity = parseInt(detailQuantity.value);
    const existingItem = cart.find(item => item.id === currentDetailBook.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentDetailBook.id,
            title: currentDetailBook.title,
            author: currentDetailBook.author,
            price: currentDetailBook.price,
            image: currentDetailBook.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    closeBookDetail();
    showNotification(`${currentDetailBook.title} (x${quantity}) added to cart!`, 'success', 'Added to Cart');
});

// Buy now from detail view
detailBuyNowBtn.addEventListener('click', () => {
    if (!currentDetailBook) return;
    
    const quantity = parseInt(detailQuantity.value);
    const existingItem = cart.find(item => item.id === currentDetailBook.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentDetailBook.id,
            title: currentDetailBook.title,
            author: currentDetailBook.author,
            price: currentDetailBook.price,
            image: currentDetailBook.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    closeBookDetail();
    
    // Show payment modal
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    subtotalAmount.textContent = `$${total}`;
    totalPaymentAmount.textContent = `$${total}`;
    paymentModal.classList.add('active');
});

// Custom notification function (replaces alert)
function showNotification(message, type = 'info', title = 'Message') {
    notificationTitle.textContent = title;
    notificationMessage.textContent = message;
    
    // Remove previous icon classes
    notificationIcon.className = 'notification-icon';
    
    // Add appropriate icon and color
    switch(type) {
        case 'success':
            notificationIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
            notificationIcon.classList.add('success');
            break;
        case 'error':
            notificationIcon.innerHTML = '<i class="fas fa-times-circle"></i>';
            notificationIcon.classList.add('error');
            break;
        case 'warning':
            notificationIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
            notificationIcon.classList.add('warning');
            break;
        case 'info':
        default:
            notificationIcon.innerHTML = '<i class="fas fa-info-circle"></i>';
            notificationIcon.classList.add('info');
    }
    
    notificationModal.classList.add('active');
}

// Close notification
notificationCloseBtn.addEventListener('click', function() {
    notificationModal.classList.remove('active');
});

// Payment method toggle
paymentMethodRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        cardForm.style.display = 'none';
        upiForm.style.display = 'none';
        walletForm.style.display = 'none';
        
        if (this.value === 'card') {
            cardForm.style.display = 'block';
        } else if (this.value === 'upi') {
            upiForm.style.display = 'block';
        } else if (this.value === 'wallet') {
            walletForm.style.display = 'block';
        }
    });
});

// Wallet button handlers
walletBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const walletName = this.textContent.trim();
        showNotification(`Redirecting to ${walletName}...`, 'info', 'Payment Processing');
    });
});

// Add click animation to all buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Scroll animation observer for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `bookSlideIn 0.6s ease-out forwards`;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe book cards, author cards, and review cards
    document.querySelectorAll('.book-card, .author-card, .review-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// Close payment modal
closePaymentBtn.addEventListener('click', function() {
    paymentModal.classList.remove('active');
});

cancelPaymentBtn.addEventListener('click', function() {
    paymentModal.classList.remove('active');
});

// Pay now button
payNowBtn.addEventListener('click', function() {
    const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (selectedMethod === 'card') {
        const cardName = document.getElementById('card-name').value;
        const cardNumber = document.getElementById('card-number').value;
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCVV = document.getElementById('card-cvv').value;
        
        if (!cardName || !cardNumber || !cardExpiry || !cardCVV) {
            showNotification('Please fill in all card details', 'warning', 'Incomplete Information');
            return;
        }
        
        if (cardNumber.length !== 16) {
            showNotification('Card number must be 16 digits', 'error', 'Invalid Card');
            return;
        }
        
        if (cardCVV.length !== 3) {
            showNotification('CVV must be 3 digits', 'error', 'Invalid CVV');
            return;
        }
    } else if (selectedMethod === 'upi') {
        const upiId = document.getElementById('upi-id').value;
        
        if (!upiId) {
            showNotification('Please enter your UPI ID', 'warning', 'Incomplete Information');
            return;
        }
        
        if (!upiId.includes('@')) {
            showNotification('Invalid UPI ID format', 'error', 'Invalid UPI');
            return;
        }
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    showNotification(`Payment of $${total} has been processed successfully! Thank you for your order.`, 'success', 'Payment Successful');
    
    // Clear cart and close modal
    setTimeout(() => {
        paymentModal.classList.remove('active');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        cartModal.classList.remove('active');
    }, 1500);
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderBooks();
    updateCart();
    
    // Filter books by category
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter books
            currentFilter = this.getAttribute('data-filter');
            renderBooks();
        });
    });
    
    // Shopping cart toggle
    cartToggle.addEventListener('click', function(e) {
        e.preventDefault();
        cartModal.classList.add('active');
    });
    
    // Close cart
    closeCart.addEventListener('click', function() {
        cartModal.classList.remove('active');
    });
    
    // Close cart when clicking outside
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    
    // Star rating in review form
    starsInput.forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.getAttribute('data-rating');
            ratingValue.value = rating;
            
            starsInput.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'active');
                } else {
                    s.classList.remove('fas', 'active');
                    s.classList.add('far');
                }
            });
        });
        
        // Hover effect for stars
        star.addEventListener('mouseover', function() {
            const rating = this.getAttribute('data-rating');
            
            starsInput.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('far');
                    s.classList.add('fas');
                } else {
                    s.classList.remove('fas');
                    s.classList.add('far');
                }
            });
        });
        
        // Reset stars on mouseout
        star.addEventListener('mouseout', function() {
            const currentRating = ratingValue.value;
            
            starsInput.forEach((s, index) => {
                if (index < currentRating) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'active');
                } else {
                    s.classList.remove('fas', 'active');
                    s.classList.add('far');
                }
            });
        });
    });
    
    // Submit review form
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('reviewerName').value;
        const text = document.getElementById('reviewText').value;
        const rating = ratingValue.value;
        
        if (name && text) {
            showNotification(`Thank you for your review, ${name}! Your ${rating}-star rating has been submitted.`, 'success', 'Review Submitted');
            
            // Reset form
            reviewForm.reset();
            ratingValue.value = 5;
            
            // Reset stars
            starsInput.forEach((s, index) => {
                if (index < 5) {
                    s.classList.remove('far');
                    s.classList.add('fas', 'active');
                } else {
                    s.classList.remove('fas', 'active');
                    s.classList.add('far');
                }
            });
        } else {
            showNotification('Please fill in all fields.', 'warning', 'Missing Information');
        }
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Your cart is empty. Add some books before checking out.', 'warning', 'Empty Cart');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
        
        // Update payment modal with total
        subtotalAmount.textContent = `$${total}`;
        totalPaymentAmount.textContent = `$${total}`;
        
        // Show payment modal
        cartModal.classList.remove('active');
        paymentModal.classList.add('active');
    });
});

// Render books based on current filter
function renderBooks() {
    bookContainer.innerHTML = '';
    
    const filteredBooks = currentFilter === 'all' 
        ? books 
        : books.filter(book => book.category === currentFilter);
    
    filteredBooks.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book-card';
        bookElement.innerHTML = `
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-rating">
                    <div class="stars">
                        ${getStarRating(book.rating)}
                    </div>
                    <span>${book.rating}</span>
                </div>
                <p class="book-price">$${book.price.toFixed(2)}</p>
                <p class="book-description">${book.description}</p>
                <div class="book-actions">
                    <button class="btn btn-primary add-to-cart" data-id="${book.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary quick-view" data-id="${book.id}">
                        <i class="fas fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
        `;
        
        bookContainer.appendChild(bookElement);
    });
    
    // Add event listeners to the new buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const bookId = parseInt(this.getAttribute('data-id'));
            addToCart(bookId);
        });
    });
    
    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', function() {
            const bookId = parseInt(this.getAttribute('data-id'));
            quickView(bookId);
        });
    });
}

// Generate star rating HTML
function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add book to cart
function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    
    if (!book) return;
    
    // Check if book is already in cart
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            image: book.image,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    updateCart();
    
    // Show feedback
    showNotification(`${book.title} added to cart!`, 'success', 'Added to Cart');
}

// Quick view function
function quickView(bookId) {
    showBookDetail(bookId);
}

// Update cart UI
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartItems.appendChild(emptyCart);
    } else {
        emptyCart.style.display = 'none';
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-author">${item.author}</p>
                    <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Add event listeners for quantity buttons
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = parseInt(this.getAttribute('data-id'));
                updateQuantity(itemId, -1);
            });
        });
        
        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = parseInt(this.getAttribute('data-id'));
                updateQuantity(itemId, 1);
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = parseInt(this.getAttribute('data-id'));
                removeFromCart(itemId);
            });
        });
    }
    
    // Update total amount
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    totalAmount.textContent = `$${total}`;
}

// Update item quantity in cart
function updateQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        // Remove item if quantity is 0 or less
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart UI
        updateCart();
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    updateCart();
}
