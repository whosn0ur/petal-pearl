document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const sidebarCategories = document.querySelectorAll('.sidebar-category');
    
    // Toggle sidebar function
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        // Only toggle the overlay, not the darkening effect
        overlay.classList.toggle('active');
    }
    
    // Event listeners
    menuToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);
    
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


    const inputBox = document.getElementById("input-box");
    const resultBox = document.getElementById("result-box");
    const suggestionsList = document.getElementById("suggestions-list");
    const searchButton = document.getElementById("search-button");
    
    let selectedSuggestionIndex = -1; 

    function autocompleteSearch(query){
        const matchingSuggestions = suggestions.filter(item =>
            item.toLowerCase().startsWith(query.toLowerCase())
        );

        if (matchingSuggestions.length > 0) {
            return matchingSuggestions[0];
        }
        
        return query;
    }

    function handleSearch() {
        const query = inputBox.value.trim().toLocaleLowerCase(); 
        if (query === "") return;

        const autoCompleteQuery = autocompleteSearch(query); 

        if (autoCompleteQuery.toLowerCase() !== query) {
            inputBox.value = autoCompleteQuery;
            query = autoCompleteQuery.toLowerCase();
        }
    

        for (const [searchTerm, redirectPage] of Object.entries(searchRedirects)) {
            if (query.includes(searchTerm)) {
                window.location.href = redirectPage; 
                return;
            }    
        }

        window.location.href = `search.html?query=${encodeURIComponent(query)}`;
    }

    function highlightSuggestion(index) {
        const suggestionItems = suggestionsList.querySelectorAll('li');
        suggestionItems.forEach(item => {
            item.classList.remove('highlighted');
        });
        
        // If index is valid, highlight the specific suggestion
        if (index >= 0 && index < suggestionItems.length) {
            suggestionItems[index].classList.add('highlighted');
            // Optionally scroll to ensure the highlighted item is visible
            suggestionItems[index].scrollIntoView({ block: 'nearest' });
        }
    }    

    function handleKeyNavigation(e) {
        const suggestionItems = suggestionsList.querySelectorAll('li');
        const itemCount = suggestionItems.length;
        
        // If there are no suggestions, do nothing
        if (itemCount === 0) {
            selectedSuggestionIndex = -1;
            return;
        }
        
        // Handle arrow down key
        if (e.key === 'ArrowDown') {
            e.preventDefault(); // Prevent the cursor from moving in the text field
            selectedSuggestionIndex = (selectedSuggestionIndex + 1) % itemCount;
            highlightSuggestion(selectedSuggestionIndex);
        }
        
        // Handle arrow up key
        else if (e.key === 'ArrowUp') {
            e.preventDefault(); // Prevent the cursor from moving in the text field
            selectedSuggestionIndex = (selectedSuggestionIndex - 1 + itemCount) % itemCount;
            highlightSuggestion(selectedSuggestionIndex);
        }
        
        // Handle Enter key when a suggestion is highlighted
        else if (e.key === 'Enter' && selectedSuggestionIndex !== -1) {
            e.preventDefault();
            const selectedItem = suggestionItems[selectedSuggestionIndex];
            inputBox.value = selectedItem.textContent;
            resultBox.style.display = "none";
            handleSearch();
        }
    }

    inputBox.addEventListener("input", function(){
        const query = inputBox.value.trim().toLocaleLowerCase(); //get the input value
        suggestionsList.innerHTML = ""; // clear previous suggestions
    
        if(query === ""){
            resultBox.style.display = "none"; // hide the result box if input is empty
            return;
        }
    
        const filteredSuggestions = suggestions.filter(item =>
            item.toLowerCase().includes(query)
        );
    
        if (filteredSuggestions.length > 0) {
            filteredSuggestions.forEach(item=> {
                const li = document.createElement("li");
                li.textContent = item;

                li.addEventListener("mouseover", function(){
                    const allItems = suggestionsList.querySelectorAll('li');
                    selectedSuggestionIndex = Array.from(allItems).indexOf(this);
                    highlightSuggestion(selectedSuggestionIndex); 
                });

                li.addEventListener("click", function(){
                    inputBox.value = item; // fill the input box with the selected suggestion
                    resultBox.style.display = "none"; // hide the result box
                });
                suggestionsList.appendChild(li);
            });
    
            resultBox.style.display = "block"; // show thee result box
        } else {
            resultBox.style.display = "none"; // hide the result if no matches
        }
    });
    
    inputBox.addEventListener("keydown", handleKeyNavigation);

    //Handle Enter key press in the search bar
    inputBox.addEventListener("keypress", function(event){
        if(event.key === "Enter" && selectedSuggestionIndex === -1){
            event.preventDefault(); // prevent form submission
            handleSearch(); // call the search function
        }
    });

    //Handle search button click
    searchButton.addEventListener("click", function(){
        handleSearch(); // call the search function
    });

    //hide the result box when clicking outside
    document.addEventListener("click", function(event){
        if (!inputBox.contains(event.target) && !resultBox.contains(event.target)){
            resultBox.style.display = "none";
            selectedSuggestionIndex = -1;
        }
    })

    document.head.insertAdjacentHTML('beforeend', `
        <style>
            #suggestions-list li.highlighted {
                background-color: #f0f0f0;
            }
            
            #suggestions-list li {
                padding: 8px 12px;
                cursor: pointer;
                transition: background-color 0.2s;
            }
            
            #suggestions-list li:hover {
                background-color: #f0f0f0;
            }
        </style>
    `);

    // Show login overlay if ?showLogin=1 is in the URL
    if (window.location.search.includes('showLogin=1')) {
        loginOverlay.style.display = 'flex';
    }
});




//login functions
    document.addEventListener("DOMContentLoaded", function() {
    // Get DOM elements
    const loginOverlay = document.getElementById("loginOverlay");
    const container = document.getElementById("container");
    const registerBtn = document.getElementById("register");
    const loginBtn = document.getElementById("login");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const closeOverlayBtn = document.getElementById("closeOverlay");
    
    // Get login icon from header
    const profileLink = document.querySelector('.icons a[href="login.html"]');
    
    // Create toast notification element
    const toastNotification = document.createElement("div");
    toastNotification.className = "toast-notification";
    document.body.appendChild(toastNotification);
    
    // Show toast function
    function showToast(message) {
        toastNotification.textContent = message;
        toastNotification.classList.add("show");
        setTimeout(function() {
            toastNotification.classList.remove("show");
        }, 3000);
    }
    
    // Show login overlay when profile icon is clicked
    profileLink.addEventListener("click", function(e) {
    e.preventDefault();

    const isLoggedIn = localStorage.getItem("loggedIn") === "true";
    const userRole = localStorage.getItem("userRole");

    if (isLoggedIn) {
        if (userRole === "admin") {
            window.location.href = "dashboard.html";
        } else {
            window.location.href = "profiledashboard.html"; 
        }
    } else {
        loginOverlay.style.display = "flex";
    }
});

    
    // Close overlay when X is clicked
    closeOverlayBtn.addEventListener("click", function() {
        loginOverlay.style.display = "none";
    });
    
    // Close overlay when clicking outside the form
    loginOverlay.addEventListener("click", function(e) {
        if (e.target === loginOverlay) {
            loginOverlay.style.display = "none";
        }
    });
    
    // Toggle between login and registration forms
    registerBtn.addEventListener("click", function() {
        container.classList.add("active");
    });
    
    loginBtn.addEventListener("click", function() {
        container.classList.remove("active");
    });

    // Password toggle functionality
    const loginTogglePassword = document.getElementById("loginTogglePassword");
    const registerTogglePassword = document.getElementById("registerTogglePassword");
    const loginPassword = document.getElementById("loginPassword");
    const registerPassword = document.getElementById("registerPassword");
    
    // Toggle login password visibility
    loginTogglePassword.addEventListener("click", function() {
        // Toggle the type attribute
        const type = loginPassword.getAttribute("type") === "password" ? "text" : "password";
        loginPassword.setAttribute("type", type);
        
        // Toggle the icon
        this.classList.toggle("bx-hide");
        this.classList.toggle("bx-show");
    });
    
    // Toggle register password visibility
    registerTogglePassword.addEventListener("click", function() {
        // Toggle the type attribute
        const type = registerPassword.getAttribute("type") === "password" ? "text" : "password";
        registerPassword.setAttribute("type", type);
        
        // Toggle the icon
        this.classList.toggle("bx-hide");
        this.classList.toggle("bx-show");
    });

    // Login functionality
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Prevent the form from submitting normally
        
        // Get values from login form
        const emailInput = document.getElementById("loginEmail");
        const passwordInput = document.getElementById("loginPassword");
        
        // Define multiple valid credentials for different user roles
        
        
        // Check if email exists in our credentials object
        if (userCredentials.hasOwnProperty(emailInput.value)) {
            const userData = userCredentials[emailInput.value];
            
            // Check if password matches
            if (passwordInput.value === userData.password) {
                // Close the login overlay
                loginOverlay.style.display = "none";
                
                if (userData.role === "admin") {
                    // Show success toast before redirecting
                    showToast(`Login successful! Welcome back, ${userData.name}. Redirecting to admin dashboard...`);
                    
                    // Redirect to admin dashboard after a delay
                    setTimeout(function() {
                        window.location.href = "dashboard.html";
                    }, 2000);
                } else {
                    // For regular users, show success message and stay on the page
                    showToast(`Login successful! Welcome back, ${userData.name}.`);
                    localStorage.setItem("loggedIn", "true");
                    localStorage.setItem("userRole", userData.role);
                    localStorage.setItem("userName", userData.name);

                    
                    const profileIcon = document.querySelector('.icons a[href="login.html"] img');
                    if (profileIcon) {
                        profileIcon.setAttribute("title", userData.name);
                    }
                }
            } else {
                // Incorrect password
                showToast("Invalid password. Please try again.");
            }
        } else {
            // Email not found
            showToast("Email not registered. Please try again or register.");
        }
        
    });
    const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('register') === 'success') {
  showToast("Registration successful! You can now login.");
}
    
});


//--------------BEST PRODUCTS IN MAIN-----------------------
async function createbestProductCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container with id '${containerId}' not found.`);
    return;
  }

  try {
    const response = await fetch('/api/products/best');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const products = await response.json();

    console.log(`Fetched ${products.length} best-selling products:`, products);
    container.innerHTML = '';

    if (products.length === 0) {
      container.innerHTML = '<p>No best-selling products found.</p>';
      return;
    }

    // Use your existing product card creation logic
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-product-id', product._id);

      card.addEventListener('click', function(e) {
        if (!e.target.closest('button')) {
          window.location.href = `/product/${product._id}`;
        }
      });

      card.innerHTML = `
        <div class="product-card-top">
          ${product.onSale ? '<div class="sale-sticker">SALE</div>' : ''}
          <div class="best-seller-badge">Best Seller</div>
          <img src="${product.image.startsWith('/images/') ? product.image : '/images/' + product.image}" alt="${product.name}">
        </div>
        <div class="product-card-content">
          <h3>${product.name}</h3>
          <div class="price-info">
            <span class="price-label">Price</span>
            <span class="price-from">was EGP ${product.priceFrom}</span>
            <span class="price-current">EGP ${product.price}</span>
          </div>
          <div class="sales-info">
            <span class="sales-count">${product.salesCount} sold</span>
          </div>
          <button class="add_button">Add to Cart</button>
          <button class="wishlist-btn" onclick="toggleWishlist(this)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
        </button>
        </div>
      `;

      const addButton = card.querySelector('.add_button');
      addButton.addEventListener('click', async (e) => {
        e.stopPropagation();
        
        // Add loading/active state
        addButton.classList.add('loading');
        addButton.disabled = true;
        
        try {
          console.log('Adding product to cart:', product); // Debug log
          await addToCart(
            product._id,
            product.category,
            product.name,
            product.price,
            product.image
          );
          
          // Success state
          addButton.classList.remove('loading');
          addButton.classList.add('added');
          addButton.textContent = 'Added to Cart';
          
          // Reset after 2 seconds
          setTimeout(() => {
            addButton.classList.remove('added');
            addButton.textContent = 'Add to Cart';
            addButton.disabled = false;
          }, 2000);
          
        } catch (error) {
          // Error state
          console.error('Error adding to cart:', error); // Debug log
          addButton.classList.remove('loading');
          addButton.disabled = false;
          addButton.classList.add('error');
          addButton.textContent = 'Try Again';
          
          setTimeout(() => {
            addButton.classList.remove('error');
            addButton.textContent = 'Add to Cart';
          }, 2000);
        }
      });

      function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
          toast.remove();
        }, 3000);
      }

      container.appendChild(card);
    });

  } catch (error) {
    console.error('Error fetching best-selling products:', error);
    container.innerHTML = '<p>Error loading products.</p>';
  }
}


//--------------------------add to cart-----------------------------------
async function addToCart(productId, category, name, price, image) {
    try {
        console.log('[Frontend] Attempting to add to cart:', { 
            productId, category, name, price, image 
        });

        const response = await fetch('/api/cart/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                productId,
                category,
                name,
                price: Number(price),
                image
            }),
            credentials: 'include'
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error('[Frontend] Error response:', errorData);
            
            let errorMessage = 'Failed to add to cart';
            try {
                const jsonError = JSON.parse(errorData);
                errorMessage = jsonError.message || errorMessage;
            } catch (e) {
                errorMessage = errorData || errorMessage;
            }
            
            throw new Error(errorMessage);
        }

        const result = await response.json();
        console.log('[Frontend] Success:', result);
        
        showToast('Product added to cart!');
        updateCartCount();
        
        return result;
    } catch (error) {
        console.error('[Frontend] Error in addToCart:', error);
        showToast(error.message || 'Failed to add to cart', 'error');
        throw error;
    }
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

window.addEventListener('DOMContentLoaded', updateCartCount);


//--------------PRODUCT PAGES CARDS----------------
async function createProductCardsByCategoryAndSubcategory(category, subcategory, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        // Suppressed: console.error(`Container with id '${containerId}' not found.`);
        return;
    }
    try {
        // Fetch the product data for the selected category and subcategory
        const response = await fetch(`/api/products/${category}/${subcategory}`);
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const products = await response.json();

        // Log the products to verify they are coming from the API
        console.log(`Fetched ${products.length} products for ${subcategory}:`, products);
        container.innerHTML = '';
        if (products.length === 0) {
            container.innerHTML = '<p>No products found.</p>';
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-product-id', product._id);

            card.addEventListener('click', function(e) {
                if (!e.target.closest('button')) {
                    window.location.href = `/product/${product._id}`;
                }
            });

            card.innerHTML = `
                <div class="product-card-top">
                    ${product.onSale ? '<div class="sale-sticker">SALE</div>' : ''}
                    <img src="${product.image.startsWith('/images/') ? product.image : '/images/' + product.image}" alt="${product.name}">
                </div>
                <div class="product-card-content">
                    <h3>${product.name}</h3>
                    <div class="price-info">
                        <span class="price-label">Price</span>
                        ${product.onSale && product.priceFrom ? `<span class="price-from">was EGP ${product.priceFrom}</span>` : ''}
                        <span class="price-current">EGP ${product.price}</span>
                    </div>
                    <button class="add_button">Add to Cart</button>
                    <button class="wishlist-btn" data-id="${product._id}" data-category="${category}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image.startsWith('/images/') ? product.image : '/images/' + product.image}">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>
            `;

            const addButton = card.querySelector('.add_button');
            addButton.addEventListener('click', async (e) => {
                e.stopPropagation();
                
                // Add loading/active state
                addButton.classList.add('loading');
                addButton.disabled = true;
                
                try {
                    console.log('Adding product to cart:', product); // Debug log
                    await addToCart(
                        product._id,
                        category, // Use the category parameter passed to the function
                        product.name,
                        product.price,
                        product.image
                    );
                    
                    // Success state
                    addButton.classList.remove('loading');
                    addButton.classList.add('added');
                    addButton.textContent = 'Added to Cart';
                    
                    // Reset after 2 seconds
                    setTimeout(() => {
                        addButton.classList.remove('added');
                        addButton.textContent = 'Add to Cart';
                        addButton.disabled = false;
                    }, 2000);
                    
                } catch (error) {
                    // Error state
                    console.error('Error adding to cart:', error); // Debug log
                    addButton.classList.remove('loading');
                    addButton.disabled = false;
                    addButton.classList.add('error');
                    addButton.textContent = 'Try Again';
                    
                    setTimeout(() => {
                        addButton.classList.remove('error');
                        addButton.textContent = 'Add to Cart';
                    }, 2000);
                }
            });

            // Add wishlist button click handler
            const wishlistBtn = card.querySelector('.wishlist-btn');
            wishlistBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const button = e.currentTarget;
                const productId = button.dataset.id;
                const category = button.dataset.category;
                const name = button.dataset.name;
                const price = button.dataset.price;
                const image = button.dataset.image;

                try {
                    button.disabled = true;
                    const originalSvg = button.innerHTML;
                    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

                    // Check if item is already in wishlist
                    const checkResponse = await fetch('/api/wishlist/items');
                    const wishlistData = await checkResponse.json();
                    const isInWishlist = wishlistData.some(wishlist => 
                        wishlist.items.some(item => item.productId === productId)
                    );

                    let response;
                    if (isInWishlist) {
                        // Remove from wishlist
                        response = await fetch(`/api/wishlist/${wishlistData[0]._id}/items/${productId}`, {
                            method: 'DELETE'
                        });
                    } else {
                        // Add to wishlist
                        response = await fetch('/api/wishlist/add', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                productId,
                                category,
                                name,
                                price,
                                image
                            })
                        });
                    }

                    const data = await response.json();

                    if (response.ok) {
                        if (isInWishlist) {
                            showToast('Product removed from wishlist', 'success');
                            button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>`;
                        } else {
                            showToast('Product added to wishlist', 'success');
                            button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="red" stroke="red" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>`;
                        }
                    } else {
                        showToast(data.message || 'Error updating wishlist', 'error');
                        button.innerHTML = originalSvg;
                    }
                } catch (error) {
                    console.error('Error updating wishlist:', error);
                    showToast('Error updating wishlist', 'error');
                    button.innerHTML = originalSvg;
                } finally {
                    setTimeout(() => {
                        button.disabled = false;
                    }, 1000);
                }
            });

            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        container.innerHTML = '<p>Error loading products.</p>';
    }
}

// Toast notification function
function showToast(message, type = 'success') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    // Add toast to the page
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

function scrollCarousel(carouselId, scrollAmount) {
    const carousel = document.getElementById(carouselId);
    carousel.scrollBy({
        top: 0,
        left: scrollAmount,
        behavior: 'smooth'
    });
}

async function createOnSaleProductCards() {
  try {
    console.log('Fetching on-sale products...');
    const response = await fetch('/api/products/onsale');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const products = await response.json();

    console.log(`Fetched ${products.length} on-sale products:`, products);

    // Group products by category
    const categoryContainers = {
      'bathandbody': document.getElementById('onsale-bath-body-carousel'),
      'makeup': document.getElementById('onsale-makeup-carousel'),
      'perfumes': document.getElementById('onsale-perfumes-carousel'),
      'skincare': document.getElementById('onsale-skincare-carousel'),
      'haircare': document.getElementById('onsale-haircare-carousel'),
      'forhim': document.getElementById('onsale-forhim-carousel')
    };

    // Log container availability
    Object.entries(categoryContainers).forEach(([category, container]) => {
      console.log(`${category} container exists:`, !!container);
    });

    // Clear all containers first
    Object.values(categoryContainers).forEach(container => {
      if (container) {
        container.innerHTML = '';
      }
    });

    if (products.length === 0) {
      console.log('No on-sale products found');
      Object.values(categoryContainers).forEach(container => {
        if (container) {
          container.innerHTML = '<p>No on-sale products found.</p>';
        }
      });
      return;
    }

    // Process each product
    products.forEach(product => {
      console.log('Processing product:', product);
      // Skip if product is not on sale
      if (!product.onSale) {
        console.log('Skipping product - not on sale:', product.name);
        return;
      }

      // Get the appropriate container based on category
      const container = categoryContainers[product.category.toLowerCase()];
      if (!container) {
        console.warn(`No container found for category: ${product.category}`);
        return;
      }

      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-product-id', product._id);

      card.addEventListener('click', function(e) {
        if (!e.target.closest('button')) {
          window.location.href = `/product/${product._id}`;
        }
      });

      // Calculate discount percentage
      const discount = Math.round(((product.priceFrom - product.price) / product.priceFrom) * 100);

      card.innerHTML = `
        <div class="product-card-top">
          <div class="sale-sticker">${discount}% OFF</div>
          <img src="${product.image.startsWith('/images/') ? product.image : '/images/' + product.image}" alt="${product.name}">
        </div>
        <div class="product-card-content">
          <h3>${product.name}</h3>
          <div class="price-info">
            <span class="price-label">Price</span>
            <span class="price-from">was EGP ${product.priceFrom}</span>
            <span class="price-current">EGP ${product.price}</span>
          </div>
          <button class="add_button">Add to Cart</button>
          <button class="wishlist-btn" onclick="toggleWishlist(this)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      `;

      const addButton = card.querySelector('.add_button');
      addButton.addEventListener('click', async (e) => {
        e.stopPropagation();
        
        // Add loading/active state
        addButton.classList.add('loading');
        addButton.disabled = true;
        
        try {
          console.log('Adding product to cart:', product);
          await addToCart(
            product._id,
            product.category,
            product.name,
            product.price,
            product.image
          );
          
          // Success state
          addButton.classList.remove('loading');
          addButton.classList.add('added');
          addButton.textContent = 'Added to Cart';
          
          // Reset after 2 seconds
          setTimeout(() => {
            addButton.classList.remove('added');
            addButton.textContent = 'Add to Cart';
            addButton.disabled = false;
          }, 2000);
          
        } catch (error) {
          // Error state
          console.error('Error adding to cart:', error);
          addButton.classList.remove('loading');
          addButton.disabled = false;
          addButton.classList.add('error');
          addButton.textContent = 'Try Again';
          
          setTimeout(() => {
            addButton.classList.remove('error');
            addButton.textContent = 'Add to Cart';
          }, 2000);
        }
      });

      container.appendChild(card);
      console.log(`Added product ${product.name} to ${product.category} container`);
    });

    // Hide empty sections
    Object.entries(categoryContainers).forEach(([category, container]) => {
      if (container && container.children.length === 0) {
        console.log(`Hiding empty section: ${category}`);
        const section = container.closest('.onsale-category-section');
        if (section) {
          section.style.display = 'none';
        }
      }
    });

  } catch (error) {
    console.error('Error fetching on-sale products:', error);
    Object.values(categoryContainers).forEach(container => {
      if (container) {
        container.innerHTML = '<p>Error loading products.</p>';
      }
    });
  }
}

async function createRandomOnSaleProductCards() {
  try {
    console.log('Fetching random on-sale products...');
    const response = await fetch('/api/products/onsale');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const products = await response.json();

    console.log(`Fetched ${products.length} on-sale products:`, products);

    const container = document.getElementById('onsale-carousel');
    if (!container) {
      console.error('On-sale carousel container not found');
      return;
    }

    container.innerHTML = '';

    if (products.length === 0) {
      container.innerHTML = '<p>No products found.</p>';
      return;
    }

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-product-id', product._id);

      card.addEventListener('click', function(e) {
        if (!e.target.closest('button')) {
          window.location.href = `/product/${product._id}`;
        }
      });

      // Calculate discount percentage
      const discount = Math.round(((product.priceFrom - product.price) / product.priceFrom) * 100);

      card.innerHTML = `
        <div class="product-card-top">
          <div class="sale-sticker">${discount}% OFF</div>
          <img src="${product.image.startsWith('/images/') ? product.image : '/images/' + product.image}" alt="${product.name}">
        </div>
        <div class="product-card-content">
          <h3>${product.name}</h3>
          <div class="price-info">
            <span class="price-label">Price</span>
            <span class="price-from">was EGP ${product.priceFrom}</span>
            <span class="price-current">EGP ${product.price}</span>
          </div>
          <button class="add_button">Add to Cart</button>
          <button class="wishlist-btn" onclick="toggleWishlist(this)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      `;

      const addButton = card.querySelector('.add_button');
      addButton.addEventListener('click', async (e) => {
        e.stopPropagation();
        
        // Add loading/active state
        addButton.classList.add('loading');
        addButton.disabled = true;
        
        try {
          console.log('Adding product to cart:', product);
          await addToCart(
            product._id,
            product.category,
            product.name,
            product.price,
            product.image
          );
          
          // Success state
          addButton.classList.remove('loading');
          addButton.classList.add('added');
          addButton.textContent = 'Added to Cart';
          
          // Reset after 2 seconds
          setTimeout(() => {
            addButton.classList.remove('added');
            addButton.textContent = 'Add to Cart';
            addButton.disabled = false;
          }, 2000);
          
        } catch (error) {
          // Error state
          console.error('Error adding to cart:', error);
          addButton.classList.remove('loading');
          addButton.disabled = false;
          addButton.classList.add('error');
          addButton.textContent = 'Try Again';
          
          setTimeout(() => {
            addButton.classList.remove('error');
            addButton.textContent = 'Add to Cart';
          }, 2000);
        }
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error('Error fetching on-sale products:', error);
    const container = document.getElementById('onsale-carousel');
    if (container) {
      container.innerHTML = '<p>Error loading products.</p>';
    }
  }
}

async function createTrendingProductCards() {
  try {
    console.log('Fetching random products for trending section...');
    const response = await fetch('/api/products/random');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const products = await response.json();

    console.log(`Fetched ${products.length} random products:`, products);

    const container = document.getElementById('trending-carousel');
    if (!container) {
      console.error('Trending carousel container not found');
      return;
    }

    container.innerHTML = '';

    if (products.length === 0) {
      container.innerHTML = '<p>No products found.</p>';
      return;
    }

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-product-id', product._id);

      card.addEventListener('click', function(e) {
        if (!e.target.closest('button')) {
          window.location.href = `/product/${product._id}`;
        }
      });

      card.innerHTML = `
        <div class="product-card-top">
          ${product.onSale ? `<div class="sale-sticker">${Math.round(((product.priceFrom - product.price) / product.priceFrom) * 100)}% OFF</div>` : ''}
          <img src="${product.image.startsWith('/images/') ? product.image : '/images/' + product.image}" alt="${product.name}">
        </div>
        <div class="product-card-content">
          <h3>${product.name}</h3>
          <div class="price-info">
            <span class="price-label">Price</span>
            ${product.onSale ? `<span class="price-from">was EGP ${product.priceFrom}</span>` : ''}
            <span class="price-current">EGP ${product.price}</span>
          </div>
          <button class="add_button">Add to Cart</button>
          <button class="wishlist-btn" onclick="toggleWishlist(this)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      `;

      const addButton = card.querySelector('.add_button');
      addButton.addEventListener('click', async (e) => {
        e.stopPropagation();
        
        // Add loading/active state
        addButton.classList.add('loading');
        addButton.disabled = true;
        
        try {
          console.log('Adding product to cart:', product);
          await addToCart(
            product._id,
            product.category,
            product.name,
            product.price,
            product.image
          );
          
          // Success state
          addButton.classList.remove('loading');
          addButton.classList.add('added');
          addButton.textContent = 'Added to Cart';
          
          // Reset after 2 seconds
          setTimeout(() => {
            addButton.classList.remove('added');
            addButton.textContent = 'Add to Cart';
            addButton.disabled = false;
          }, 2000);
          
        } catch (error) {
          // Error state
          console.error('Error adding to cart:', error);
          addButton.classList.remove('loading');
          addButton.disabled = false;
          addButton.classList.add('error');
          addButton.textContent = 'Try Again';
          
          setTimeout(() => {
            addButton.classList.remove('error');
            addButton.textContent = 'Add to Cart';
          }, 2000);
        }
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error('Error fetching random products:', error);
    const container = document.getElementById('trending-carousel');
    if (container) {
      container.innerHTML = '<p>Error loading products.</p>';
    }
  }
}

//Initialize product cards
window.onload = function() {
  //main products
  createRandomOnSaleProductCards();
  createbestProductCards('best-carousel');
  createTrendingProductCards();

  createProductCardsByCategoryAndSubcategory('perfumes', 'his', 'His-carousel');
  createProductCardsByCategoryAndSubcategory('perfumes', 'her', 'Hers-carousel');
  createProductCardsByCategoryAndSubcategory('perfumes', 'unisex', 'Unisex-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'foundation', 'foundation-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'concealer', 'concealer-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'blusher', 'blusher-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'mascara', 'mascara-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'primer', 'primer-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'eyeshadow', 'eyeshadow-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'highlighter', 'highlighter-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'eyeliner', 'eyeliner-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'lips', 'lips-carousel');
  createProductCardsByCategoryAndSubcategory('makeup', 'nailpolish', 'nailpolish-carousel');

  createProductCardsByCategoryAndSubcategory('skincare', 'cleanser', 'cleanser-carousel');
  createProductCardsByCategoryAndSubcategory('skincare', 'moisturizer', 'moisturizer-carousel');
  createProductCardsByCategoryAndSubcategory('skincare', 'toner', 'toner-carousel');
  createProductCardsByCategoryAndSubcategory('skincare', 'serum', 'serum-carousel');
  createProductCardsByCategoryAndSubcategory('skincare', 'spf', 'spf-carousel');
  createProductCardsByCategoryAndSubcategory('skincare', 'mask', 'mask-carousel');
  createProductCardsByCategoryAndSubcategory('skincare', 'lipcare', 'lipcare-carousel');
  createProductCardsByCategoryAndSubcategory('haircare', 'shampoo', 'shampoo-carousel');
  createProductCardsByCategoryAndSubcategory('haircare', 'conditioner', 'conditioner-carousel');
  createProductCardsByCategoryAndSubcategory('haircare', 'leavein', 'leavein-carousel');
  createProductCardsByCategoryAndSubcategory('haircare', 'gel', 'gel-carousel');
  createProductCardsByCategoryAndSubcategory('haircare', 'masks', 'masks-carousel');
  createProductCardsByCategoryAndSubcategory('haircare', 'oil', 'oil-carousel');
  

  createProductCardsByCategoryAndSubcategory('bathandbody', 'showergel', 'showergel-carousel');
  createProductCardsByCategoryAndSubcategory('bathandbody', 'bodyscrub', 'bodyscrub-carousel');
  createProductCardsByCategoryAndSubcategory('bathandbody', 'lotion', 'lotion-carousel');
  createProductCardsByCategoryAndSubcategory('bathandbody', 'deodorant', 'deodorant-carousel');
  createProductCardsByCategoryAndSubcategory('bathandbody', 'bodyoil', 'bodyoil-carousel');
  createProductCardsByCategoryAndSubcategory('bathandbody', 'hairremoval', 'hairremoval-carousel');
  createProductCardsByCategoryAndSubcategory('forhim', 'beard', 'beard-carousel');
  createProductCardsByCategoryAndSubcategory('forhim', 'deodorants', 'deodorants-carousel');
  createProductCardsByCategoryAndSubcategory('forhim', 'shower_gels', 'shower_gels-carousel');
  

 };


function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product._id);

    // Check if product is in wishlist
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const isInWishlist = wishlist.includes(product._id);
    const wishlistBtnClass = isInWishlist ? 'wishlist-btn active' : 'wishlist-btn';
    const wishlistBtnFill = isInWishlist ? 'red' : 'none';

    card.innerHTML = `
        <div class="product-card-top">
            <img src="${product.image}" alt="${product.name}">
            <button class="${wishlistBtnClass}" onclick="toggleWishlist(this)">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${wishlistBtnFill}" stroke="red" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        </div>
        <div class="product-card-content">
            <h3>${product.name}</h3>
            <div class="price-info">
                <span class="price-label">Price</span>
                <span class="price-current">EGP ${product.price}</span>
            </div>
            <button class="add_button" onclick="addToCart('${product._id}', '${product.category}', '${product.name}', ${product.price}, '${product.image}')">Add to Cart</button>
        </div>
    `;

    return card;
}

// Function to toggle wishlist
async function toggleWishlist(btn) {
    // Get product ID and details
    const productCard = btn.closest('.product-card');
    const productId = productCard.getAttribute('data-product-id');
    
    if (!productId) {
        console.error("Could not find product ID");
        return;
    }

    // Get product details
    const productName = productCard.querySelector('h3').textContent;
    const priceText = productCard.querySelector('.price-current').textContent;
    const price = parseFloat(priceText.replace('EGP ', ''));
    const image = productCard.querySelector('img').src;
    const category = productCard.closest('.category-section').querySelector('h2').textContent.toLowerCase();

    // Check if product is in wishlist
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const isInWishlist = wishlist.includes(productId);
    
    try {
        if (isInWishlist) {
            // Remove from wishlist
            const response = await fetch(`/api/wishlist/${productId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to remove from wishlist');
            }

            wishlist.splice(wishlist.indexOf(productId), 1);
            btn.classList.remove('active');
            btn.querySelector('svg').setAttribute('fill', 'none');
            showToast('Product removed from wishlist!');
        } else {
            // Add to wishlist
            const response = await fetch('/api/wishlist/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    productId,
                    category,
                    name: productName,
                    price,
                    image
                })
            });

            if (!response.ok) {
                throw new Error('Failed to add to wishlist');
            }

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
    } catch (error) {
        console.error('Error updating wishlist:', error);
        showToast('Failed to update wishlist', 'error');
    }
    
    // Prevent the click from propagating to parent elements
    event.preventDefault();
    event.stopPropagation();
    return false;
}

// Function to initialize wishlist buttons on page load
async function initWishlistButtons() {
    try {
        // Fetch wishlist from backend
        const response = await fetch('/api/wishlist/items');
        if (!response.ok) {
            throw new Error('Failed to fetch wishlist');
        }
        
        const wishlists = await response.json();
        const wishlist = wishlists[0]?.items || [];
        
        // Update localStorage with product IDs
        const productIds = wishlist.map(item => item.productId);
        localStorage.setItem('wishlist', JSON.stringify(productIds));
        
        // Find all product cards
        document.querySelectorAll('.product-card').forEach(card => {
            const productId = card.getAttribute('data-product-id');
            const wishlistBtn = card.querySelector('.wishlist-btn');
            
            if (wishlistBtn) {
                // Only mark as active if this product is in the wishlist
                if (productIds.includes(productId)) {
                    wishlistBtn.classList.add('active');
                    wishlistBtn.querySelector('svg').setAttribute('fill', 'red');
                } else {
                    wishlistBtn.classList.remove('active');
                    wishlistBtn.querySelector('svg').setAttribute('fill', 'none');
                }
            }
        });
    } catch (error) {
        console.error('Error initializing wishlist buttons:', error);
    }
}

// Initialize wishlist buttons when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initWishlistButtons();
    
    // Other initialization code can go here
  });


  //sliders in main page
  document.addEventListener('DOMContentLoaded', function() {
            const track = document.querySelector('.carousel-track');
            const slides = document.querySelectorAll('.carousel-slide');
            const indicators = document.querySelectorAll('.indicator');
            const slideWidth = slides[0].offsetWidth + 20; // Including margin
            let currentIndex = 0;
            
            // Set initial position
            updateCarousel();
            
            // Update carousel position
            function updateCarousel() {
                track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
                
                // Update indicators
                indicators.forEach((indicator, index) => {
                    if (index === currentIndex % 4) {
                        indicator.classList.add('active');
                    } else {
                        indicator.classList.remove('active');
                    }
                });
            }
            
            // Add this function to handle both forward and backward navigation
            function goToSlide(index) {
                currentIndex = index;
                
                // Handle wrapping
                if (currentIndex < 0) {
                    currentIndex = slides.length - 3;
                    updateCarousel();
                    
                    setTimeout(() => {
                        track.style.transition = 'none';
                        currentIndex = 0;
                        updateCarousel();
                        setTimeout(() => {
                            track.style.transition = 'transform 0.5s ease-in-out';
                        }, 20);
                    }, 500);
                } else if (currentIndex >= slides.length - 2) {
                    updateCarousel();
                    setTimeout(() => {
                        track.style.transition = 'none';
                        currentIndex = 0;
                        updateCarousel();
                        setTimeout(() => {
                            track.style.transition = 'transform 0.5s ease-in-out';
                        }, 20);
                    }, 500);
                } else {
                    updateCarousel();
                }
            }

            indicators.forEach(indicator => {
                indicator.addEventListener('click', () => {
                    goToSlide(parseInt(indicator.dataset.index));
                });
            });
            
            // Handle window resize
            window.addEventListener('resize', () => {
                const newSlideWidth = slides[0].offsetWidth + 20;
                if (newSlideWidth !== slideWidth) {
                    slideWidth = newSlideWidth;
                    updateCarousel();
                }
            });
        });





        