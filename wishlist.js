document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const sidebarCategories = document.querySelectorAll('.sidebar-category');
    const emptyWishlistBtn = document.getElementById('emptyWishlist');
    const addAllToBagBtn = document.getElementById('addAllToBag');
    
    // Toggle sidebar function
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        // Only toggle the overlay, not the darkening effect
        overlay.classList.toggle('active');
    }
    
    // Event listeners
    menuToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);
    emptyWishlistBtn.addEventListener('click', emptyWishlist);
    addAllToBagBtn.addEventListener('click', addAllToBag);
    
    // Make categories active on click
    sidebarCategories.forEach(category => {
        category.addEventListener('click', function() {
            // Remove active class from all categories
            sidebarCategories.forEach(cat => {
                cat.classList.remove('active');
            });
            
            // Add active class to clicked category
            this.classList.add('active');
        });
    });

    // Initialize wishlist functionality
    initWishlistButtons();
    loadWishlistItems();
});

// Function to toggle wishlist
function toggleWishlist(btn) {
    // Get stored wishlist
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Get product ID
    const productCard = btn.closest('.product-card');
    const productId = productCard.getAttribute('data-product-id');
    
    if (!productId) {
        console.error("Could not find product ID");
        return;
    }
    
    // Check if product is in wishlist
    const isInWishlist = wishlist.includes(productId);
    
    if (isInWishlist) {
        // Remove from wishlist
        wishlist = wishlist.filter(id => id !== productId);
        btn.classList.remove('active');
        btn.querySelector('svg').setAttribute('fill', 'none');
        showToast('Product removed from wishlist!');
    } else {
        // Add to wishlist
        wishlist.push(productId);
        btn.classList.add('active');
        btn.querySelector('svg').setAttribute('fill', 'red');
        showToast('Product added to wishlist!');
    }
    
    // Save to localStorage
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // Animation feedback
    btn.style.transform = 'scale(1.2)';
    setTimeout(function() {
        btn.style.transform = 'scale(1)';
    }, 200);
    
    // Prevent the click from propagating to parent elements
    event.preventDefault();
    event.stopPropagation();
    return false;
}

// Function to initialize wishlist buttons on page load
function initWishlistButtons() {
    // Get stored wishlist
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Find all product cards
    document.querySelectorAll('.product-card').forEach(card => {
        const productId = card.getAttribute('data-product-id');
        const wishlistBtn = card.querySelector('.wishlist-btn');
        
        if (wishlistBtn) {
            // Only mark as active if this product is in the wishlist
            if (wishlist.includes(productId)) {
                wishlistBtn.classList.add('active');
                wishlistBtn.querySelector('svg').setAttribute('fill', 'red');
            } else {
                wishlistBtn.classList.remove('active');
                wishlistBtn.querySelector('svg').setAttribute('fill', 'none');
            }
        }
    });
}

async function loadWishlistItems() {
    const container = document.getElementById('wishlistContent');
    
    try {
        // Fetch wishlist items from backend
        const response = await fetch('/api/wishlist/items');
        if (!response.ok) throw new Error('Failed to fetch wishlist');
        
        const wishlists = await response.json();
        
        // Clear container
        container.innerHTML = '';
        
        // Show empty wishlist message if no items
        if (!wishlists || wishlists.length === 0 || !wishlists[0].items || wishlists[0].items.length === 0) {
            container.innerHTML = `
                <div class="wishlist-empty">
                    <p>Your wishlist is empty</p>
                    <a href="/" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
            return;
        }
        
        // Create products container
        const productsContainer = document.createElement('div');
        productsContainer.className = 'wishlist-products';
        
        // Display each wishlist item
        wishlists[0].items.forEach(item => {
            const productCard = createWishlistItemCard(item);
            productsContainer.appendChild(productCard);
        });
        
        container.appendChild(productsContainer);
    } catch (error) {
        console.error('Error loading wishlist:', error);
        container.innerHTML = `
            <div class="wishlist-error">
                <p>Error loading wishlist items. Please try again later.</p>
            </div>
        `;
    }
}

function createWishlistItemCard(item) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', item.productId);
    
    // Make the entire card clickable to view product details
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
        // Don't navigate if clicking on buttons
        if (e.target.closest('.add_button') || e.target.closest('.wishlist-btn')) {
            return;
        }
        window.location.href = `/product/${item.productId}`;
    });
    
    card.innerHTML = `
        <div class="product-card-top">
            <img src="${item.image}" alt="${item.name}">
            <button class="wishlist-btn active" onclick="removeFromWishlist('${item.productId}')">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="red" stroke="red" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        </div>
        <div class="product-card-content">
            <h3>${item.name}</h3>
            <div class="price-info">
                <span class="price-label">Price</span>
                <span class="price-current">EGP ${item.price}</span>
            </div>
            <button class="add_button" onclick="addToCart('${item.productId}', '${item.category}', '${item.name}', '${item.price}', '${item.image}')">Add to Cart</button>
        </div>
    `;
    
    return card;
}

async function removeFromWishlist(productId) {
    try {
        // First get the wishlist to get the wishlistId
        const wishlistResponse = await fetch('/api/wishlist/items');
        if (!wishlistResponse.ok) throw new Error('Failed to fetch wishlist');
        const wishlists = await wishlistResponse.json();
        
        if (!wishlists || wishlists.length === 0 || !wishlists[0]._id) {
            throw new Error('No wishlist found');
        }

        const wishlistId = wishlists[0]._id;
        
        // Now remove the item using the correct endpoint
        const response = await fetch(`/api/wishlist/${wishlistId}/items/${productId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to remove item from wishlist');
        
        showToast('Item removed from wishlist');
        loadWishlistItems(); // Reload the wishlist
    } catch (error) {
        console.error('Error removing from wishlist:', error);
        showToast('Failed to remove item from wishlist', 'error');
    }
}

async function addToCart(productId, category, name, price, image) {
    try {
        const response = await fetch('/api/cart/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                productId,
                category,
                name,
                price: Number(price),
                image: image,
                quantity: 1
            }),
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error('Failed to add to cart');
        }

        const result = await response.json();
        showToast('Product added to cart!');
        
        // Update cart count in header
        const cartCountElement = document.getElementById('cartCount');
        if (cartCountElement) {
            cartCountElement.textContent = result.cartItemsCount || 0;
        }
    } catch (error) {
        console.error('Error adding to cart:', error);
        showToast('Failed to add product to cart', 'error');
    }
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Hide and remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
}

async function updateCartCount() {
    try {
        const response = await fetch('/api/cart/items');
        if (!response.ok) throw new Error('Failed to fetch cart items');
        const cartItems = await response.json();

        const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
        const cartCountElement = document.getElementById('cartCount');
        if (cartCountElement) {
            cartCountElement.textContent = totalCount;
        }
    } catch (error) {
        console.error('Error updating cart count:', error);
    }
}

async function emptyWishlist() {
    if (!confirm('Are you sure you want to empty your wishlist?')) {
        return;
    }

    try {
        const response = await fetch('/api/wishlist/empty', {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to empty wishlist');
        
        showToast('Wishlist emptied successfully');
        loadWishlistItems(); // Reload the wishlist
    } catch (error) {
        console.error('Error emptying wishlist:', error);
        showToast('Failed to empty wishlist', 'error');
    }
}

async function addAllToBag() {
    try {
        // Get all wishlist items
        const response = await fetch('/api/wishlist/items');
        if (!response.ok) throw new Error('Failed to fetch wishlist items');
        
        const wishlists = await response.json();
        
        if (!wishlists || wishlists.length === 0 || !wishlists[0].items || wishlists[0].items.length === 0) {
            showToast('Your wishlist is empty', 'error');
            return;
        }

        let addedCount = 0;
        let failedCount = 0;

        // Add each wishlist item to cart using the API
        for (const item of wishlists[0].items) {
            try {
                const cartResponse = await fetch('/api/cart/add', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        productId: item.productId,
                        category: item.category,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        quantity: 1
                    })
                });

                if (cartResponse.ok) {
                    addedCount++;
                } else {
                    failedCount++;
                }
            } catch (error) {
                console.error('Error adding item to cart:', error);
                failedCount++;
            }
        }

        // Update cart count in header
        await updateCartCount();
        
        if (addedCount > 0) {
            showToast(`Added ${addedCount} items to cart${failedCount > 0 ? ` (${failedCount} failed)` : ''}`);
        } else {
            showToast('Failed to add items to cart', 'error');
        }
    } catch (error) {
        console.error('Error adding items to cart:', error);
        showToast('Failed to add items to cart', 'error');
    }
}




