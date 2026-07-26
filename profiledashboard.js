const orders = {
  EVER42: {
    id: "EVER42",
    date: "Mar 28, 2025",
    status: "Delivered",
    items: [
      {
        name: "Bioderma Photoderm Cover Touch Mineral SPF50+",
        price: 899.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 685.0,
        quantity: 1,
      },
    ],
    shipping: 0,
    tax: 0,
    total: 1584.0,
    address: "123 Main St, New York, NY 10001",
    tracking: "UYFEX87654321",
  },
  EVER41: {
    id: "EVER41",
    date: "Mar 15, 2025",
    status: "Delivered",
    items: [
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 1899.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 120.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 485.0,
        quantity: 1,
      },
    ],
    shipping: 0,
    tax: 0,
    total: 2504.0,
    address: "123 Main St, New York, NY 10001",
    tracking: "FEDEX87654321",
  },
  EVER40: {
    id: "EVER40",
    date: "Feb 27, 2025",
    status: "Delivered",
    items: [
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 1299.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml ",
        price: 799.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 450.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 992.0,
        quantity: 1,
      },
    ],
    shipping: 0,
    tax: 0,
    total: 3540.0,
    address: "123 Main St, New York, NY 10001",
    tracking: "FEDEX87654321",
  },
  EVER39: {
    id: "EVER39",
    date: "Feb 19, 2025",
    status: "Delivered",
    items: [
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 999.0,
        quantity: 1,
      },
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 201.0,
        quantity: 1,
      },
    ],
    shipping: 0,
    tax: 0,
    total: 1200.0,
    address: "123 Main St, New York, NY 10001",
    tracking: "DHL98765432",
  },
  EVER38: {
    id: "EVER38",
    date: "Feb 05, 2025",
    status: "Delivered",
    items: [
      {
        name: "Avène Sun Intense Protect Fluid Fragrance-Free SPF50+ 150ml",
        price: 759.0,
        quantity: 1,
      },
    ],
    shipping: 0,
    tax: 0,
    total: 759.0,
    address: "123 Main St, New York, NY 10001",
    tracking: "UPS45678901",
  },
};

// Get modal elements
const modal = document.getElementById("orderDetailsModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.querySelector(".close-modal");

// Get all detail buttons and order IDs
const detailButtons = document.querySelectorAll(".detail-btn");
const orderIds = document.querySelectorAll(".order-id");

// Function to format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// Function to get status badge class
function getStatusBadgeClass(status) {
  switch (status.toLowerCase()) {
    case 'delivered':
      return 'status-delivered';
    case 'processing':
      return 'status-processing';
    case 'shipped':
      return 'status-shipped';
    case 'cancelled':
      return 'status-cancelled';
    default:
      return '';
  }
}

// Function to load orders
async function loadOrders() {
  try {
    const response = await fetch('/api/orders/user-orders');
    if (!response.ok) throw new Error('Failed to fetch orders');
    
    const orders = await response.json();
    const tableBody = document.getElementById('ordersTableBody');
    
    // Clear existing orders
    tableBody.innerHTML = '';
    
    if (orders.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="no-orders">No orders found</td>
        </tr>
      `;
      return;
    }
    
    // Add each order to the table
    orders.forEach(order => {
      // Calculate total number of items (sum of quantities if available)
      let itemCount = 0;
      if (Array.isArray(order.items)) {
        itemCount = order.items.reduce((sum, item) => sum + (item.quantity || 1), 0);
      } else if (typeof order.items === 'number') {
        itemCount = order.items;
      }
      const row = document.createElement('tr');
      row.className = 'table-row';
      row.innerHTML = `
        <td><span class="order-id" data-id="${order.id}">#${order.id}</span></td>
        <td>${formatDate(order.date)}</td>
        <td>${itemCount} items</td>
        <td>EGP ${order.amount.toFixed(2)}</td>
        <td><span class="status-badge ${getStatusBadgeClass(order.status)}">${order.status}</span></td>
        <td><button class="detail-btn" data-id="${order.id}">Details</button></td>
      `;
      tableBody.appendChild(row);
    });
    
    // Update order count in dashboard
    const orderCount = document.querySelector('.stat-card .stat-value');
    if (orderCount) {
      orderCount.textContent = orders.length;
    }

    // Update reward points dynamically (e.g., 100 points per order)
    const rewardPoints = document.querySelectorAll('.stat-card .stat-value')[1];
    if (rewardPoints) {
      rewardPoints.textContent = orders.length * 100;
    }
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.detail-btn').forEach(btn => {
      btn.addEventListener('click', () => showOrderDetails(btn.dataset.id, orders));
    });
    
  } catch (error) {
    console.error('Error loading orders:', error);
    showToast('Failed to load orders', 'error');
  }
}

// Function to show order details
function showOrderDetails(orderId, orders) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  
  const modal = document.getElementById('orderDetailsModal');
  const modalContent = document.getElementById('modalContent');
  
  // Create order details HTML
  modalContent.innerHTML = `
    <div class="order-details">
      <div class="order-info">
        <div class="info-row">
          <span class="label">Order Number:</span>
          <span class="value">#${order.id}</span>
        </div>
        <div class="info-row">
          <span class="label">Date:</span>
          <span class="value">${formatDate(order.date)}</span>
        </div>
        <div class="info-row">
          <span class="label">Status:</span>
          <span class="value status-badge ${getStatusBadgeClass(order.status)}">${order.status}</span>
        </div>
        <div class="info-row">
          <span class="label">Payment Method:</span>
          <span class="value">${order.paymentMethod}</span>
        </div>
      </div>
      
      <div class="shipping-info">
        <h3>Shipping Address</h3>
        <p>${order.shippingAddress.firstName} ${order.shippingAddress.lastName}</p>
        <p>${order.shippingAddress.address}</p>
        <p>${order.shippingAddress.city}, ${order.shippingAddress.country} ${order.shippingAddress.postalCode}</p>
        <p>Phone: ${order.shippingAddress.phone}</p>
      </div>
      
      <div class="order-items">
        <h3>Order Items</h3>
        <div class="items-list">
          ${order.items.map(item => `
            <div class="order-item">
              <img src="/images/${item.image}" alt="${item.name}">
              <div class="item-details">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
                <p>Price: EGP ${item.price.toFixed(2)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="order-summary">
        <div class="summary-row">
          <span>Subtotal:</span>
          <span>EGP ${order.subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping:</span>
          <span>EGP ${order.shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Tax:</span>
          <span>EGP ${order.tax.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
          <span>Total:</span>
          <span>EGP ${order.amount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  `;
  
  // Show modal
  modal.style.display = 'block';
  
  // Add event listener to close button
  const closeBtn = modal.querySelector('.close-modal');
  closeBtn.onclick = () => {
    modal.style.display = 'none';
  };
  
  // Close modal when clicking outside
  window.onclick = (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
}

// Load orders when the page loads
document.addEventListener('DOMContentLoaded', () => {
  loadOrders();
  
  // Add event listener to orders tab
  const ordersTab = document.querySelector('a[data-tab="orders"]');
  if (ordersTab) {
    ordersTab.addEventListener('click', () => {
      loadOrders(); // Reload orders when switching to orders tab
    });
  }
});

// Add click event listeners to detail buttons
detailButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const orderId = this.getAttribute("data-id");
    showOrderDetails(orderId);
  });
});

// Add click event listeners to order IDs
orderIds.forEach((id) => {
  id.addEventListener("click", function () {
    const orderId = this.getAttribute("data-id");
    showOrderDetails(orderId);
  });
});

// Close modal when clicking the close button
closeModal.addEventListener("click", function () {
  modal.style.display = "none";
});

// Close modal when clicking outside the modal content
window.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// Replace the static addresses array with API-based logic
let addresses = [];

// Get userId from hidden input
const userId = document.getElementById('userId').value;

// Fetch addresses from backend
async function fetchAddresses() {
  try {
    const res = await fetch(`/api/users/${userId}/addresses`);
    addresses = await res.json();
    renderAddresses();
  } catch (err) {
    addresses = [];
    renderAddresses();
  }
}

// Add or update address via backend
async function saveAddress() {
  const id = addressIdField.value;
  const addressData = {
    name: addressNameField.value,
    street: streetAddressField.value,
    apt: aptSuiteField.value,
    city: cityField.value,
    state: stateField.value,
    zip: zipCodeField.value,
    isDefault: false,
  };
  try {
    if (id) {
      // Update
      await fetch(`/api/users/${userId}/addresses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addressData)
      });
    } else {
      // Add
      await fetch(`/api/users/${userId}/addresses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addressData)
      });
    }
    addressModal.classList.remove('show');
    fetchAddresses();
  } catch (err) {
    addressModal.classList.remove('show');
    fetchAddresses();
  }
}

// Delete address via backend
async function deleteAddress(id) {
  try {
    await fetch(`/api/users/${userId}/addresses/${id}`, { method: 'DELETE' });
    fetchAddresses();
  } catch (err) {
    fetchAddresses();
  }
}

// Set address as default via backend
async function setAsDefault(id) {
  try {
    await fetch(`/api/users/${userId}/addresses/${id}/default`, { method: 'PUT' });
    fetchAddresses();
  } catch (err) {
    fetchAddresses();
  }
}

// On DOMContentLoaded, fetch addresses from backend
document.addEventListener("DOMContentLoaded", function () {
  fetchAddresses();
  renderAddresses(); // fallback if fetch fails
  setupEventListeners();

  // --- Minimal robust overlay logic for Add New Address ---
  const addAddressBtn = document.getElementById("addAddressBtn");
  const addressModal = document.getElementById("addressModal");
  const closeBtns = addressModal ? addressModal.querySelectorAll(".close, #cancelBtn") : [];

  if (addAddressBtn && addressModal) {
    addAddressBtn.onclick = function () {
      addressModal.classList.add("show");
    };
    closeBtns.forEach(btn => {
      btn.onclick = function () {
        addressModal.classList.remove("show");
      };
    });
    addressModal.onclick = function (e) {
      if (e.target === addressModal) {
        addressModal.classList.remove("show");
      }
    };
  }
});

// Setup Event Listeners
function setupEventListeners() {
  // Close modals on X click
  closeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      addressModal.classList.remove('show');
      deleteModal.style.display = "none";
    });
  });

  // Cancel buttons
  cancelBtn.addEventListener("click", function () {
    addressModal.classList.remove('show');
  });

  cancelDeleteBtn.addEventListener("click", function () {
    deleteModal.style.display = "none";
  });

  // Form submission
  addressForm.addEventListener("submit", function (e) {
    e.preventDefault();
    saveAddress();
  });

  // Confirm delete
  confirmDeleteBtn.addEventListener("click", function () {
    deleteAddress(addressToDelete);
    deleteModal.style.display = "none";
  });

  // Close modals when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target == addressModal) {
      addressModal.classList.remove('show');
    }
    if (e.target == deleteModal) {
      addressToDelete = null;
      deleteModal.style.display = "none";
    }
  });
}

// Render all addresses
function renderAddresses() {
  addressContainer.innerHTML = "";
  console.log("Rendering addresses:", addresses); // Debug

  addresses.forEach((address) => {
    const addressCard = document.createElement("div");
    addressCard.className = "address-card";

    addressCard.innerHTML = `
            <h2>${address.name}</h2>
            <p>${address.street}</p>
            ${address.apt ? `<p>${address.apt}</p>` : ""}
            <p>${address.city}, ${address.state} ${address.zip}</p>
            ${
              address.isDefault
                ? '<span class="default-badge">Default Address</span>'
                : ""
            }
            <div class="buttons-container">
                <button class="btn btn-edit" data-id="${address._id}">Edit</button>
                <button class="btn btn-delete" data-id="${address._id}" ${
      address.isDefault ? "disabled" : ""
    }>Delete</button>
                ${
                  !address.isDefault
                    ? `<button class="btn btn-default" data-id="${address._id}">Set as Default</button>`
                    : ""
                }
            </div>
        `;

    addressContainer.appendChild(addressCard);
  });

  // Add event listeners to buttons
  addButtonEventListeners();
}

// Add event listeners to dynamically created buttons
function addButtonEventListeners() {
  // Edit buttons
  document.querySelectorAll(".btn-edit").forEach((button) => {
    button.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
      editAddress(id);
    });
  });

  // Delete buttons
  document.querySelectorAll(".btn-delete").forEach((button) => {
    button.addEventListener("click", function () {
      addressToDelete = this.getAttribute("data-id");
      deleteModal.style.display = "block";
    });
  });

  // Set as Default buttons
  document.querySelectorAll(".btn-default").forEach((button) => {
    button.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
      setAsDefault(id);
    });
  });
}

// Open add address modal
function openAddModal() {
  modalTitle.textContent = "Add New Address";
  addressForm.reset();
  addressIdField.value = "";
  addressModal.classList.add('show');
}

// Edit address: open modal with pre-filled fields and correct title
function editAddress(addressId) {
    const address = addresses.find(addr => addr._id === addressId);
    if (!address) {
        showToast('Address not found for editing.', 'error');
        return;
    }
    document.getElementById('modalTitle').textContent = 'Edit Address';
    document.getElementById('addressId').value = address._id;
    document.getElementById('addressName').value = address.name || '';
    document.getElementById('streetAddress').value = address.street || '';
    document.getElementById('aptSuite').value = address.apt || '';
    document.getElementById('city').value = address.city || '';
    document.getElementById('state').value = address.state || '';
    document.getElementById('zipCode').value = address.zip || '';
    document.getElementById('addressModal').classList.add('show');
}

// Open delete confirmation modal
function openDeleteConfirmation(id) {
  addressToDelete = id;
  deleteModal.style.display = "block";
}

document.addEventListener("DOMContentLoaded", function () {
  // Tab Navigation
  const tabLinks = document.querySelectorAll(".nav-link[data-tab]");
  const tabContents = document.querySelectorAll(".tab-content");

  tabLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all tabs
      tabLinks.forEach((item) => item.classList.remove("active"));
      tabContents.forEach((item) => item.classList.remove("active"));

      // Add active class to clicked tab
      this.classList.add("active");

      // Show corresponding content
      const tabId = this.getAttribute("data-tab");
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Logout functionality
  const logoutBtn = document.getElementById("logout-btn");

  logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (confirm("Are you sure you want to logout?")) {
      // Clear login data
      localStorage.removeItem("loggedIn");
      localStorage.removeItem("userRole");
      localStorage.removeItem("userName");

      alert("Logged out successfully!");

      // Redirect to homepage or login
      window.location.href = "/";
    }
  });

  // Prescription refill functionality
  const refillBtns = document.querySelectorAll(
    ".prescription-actions .btn-primary"
  );
  refillBtns.forEach((btn) => {
    if (btn.textContent === "Refill") {
      btn.addEventListener("click", function () {
        alert(
          "Refill request submitted! You will receive a confirmation email shortly."
        );
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Get DOM elements
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const sidebarCategories = document.querySelectorAll(".sidebar-category");

  // Toggle sidebar function
  function toggleSidebar() {
    sidebar.classList.toggle("active");
    // Only toggle the overlay, not the darkening effect
    overlay.classList.toggle("active");
  }

  // Event listeners
  menuToggle.addEventListener("click", toggleSidebar);
  overlay.addEventListener("click", toggleSidebar);

  // Make categories active on click
  sidebarCategories.forEach((category) => {
    category.addEventListener("click", function () {
      // Remove active class from all categories
      sidebarCategories.forEach((cat) => {
        cat.classList.remove("active");
      });

      // Add active class to clicked category
      this.classList.add("active");
    });
  });
});

import showFunToast from "/js/toast.js";

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("profile-form");
  const submitBtn = form.querySelector("button[type='submit']");

  // Save original values on load (your existing code here)
  const originalValues = {
    name: document.getElementById("firstName").value.trim(),
    email: document.getElementById("email").value.trim(),
  };

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get userId from the submit button's data attribute
    const userId = submitBtn.getAttribute("data-user-id") || "";

    const name = document.getElementById("firstName").value.trim();
    const email = document.getElementById("email").value.trim();

    const oldPassword = document.getElementById("currentPassword").value.trim();
    const newPassword = document.getElementById("newPassword").value.trim();

    const hasChanged =
      name !== originalValues.name ||
      email !== originalValues.email ||
      (oldPassword !== "" && newPassword !== "");

    if (!hasChanged) {
      showFunToast("ℹ️ No changes detected.", "#ff0000");
      return;
    }

    if ((oldPassword && !newPassword) || (!oldPassword && newPassword)) {
      showFunToast("⚠️ Please fill both old and new passwords.", "#ff0000");
      return;
    }

    const formData = { name, email };

    if (oldPassword && newPassword) {
      formData.oldpassword = oldPassword;
      formData.newpassword = newPassword;
    }

    try {
      const response = await fetch(`/api/users/updateprofile/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        showFunToast("✅ User updated successfully!", "#f5d5cb");
        setTimeout(() => {
          window.location.href = `/`;
        }, 2000);
      } else {
        showFunToast(
          "❌ Update failed: " + (data.message || "Unknown error"),
          "#ff0000"
        );
      }
    } catch (error) {
      console.error("Update error:", error);
      showFunToast("❌ Update failed: Network error", "#ff0000");
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
    const addAddressBtn = document.getElementById('addAddressBtn');
    const addressContainer = document.getElementById('addressContainer');

    // Function to create address form
    function createAddressForm() {
        const formHTML = `
            <div class="address-form">
                <h3>Add New Address</h3>
                <form id="newAddressForm">
                    <div class="form-group">
                        <label for="fullName">Full Name</label>
                        <input type="text" id="fullName" name="fullName" required>
                    </div>
                    <div class="form-group">
                        <label for="phoneNumber">Phone Number</label>
                        <input type="tel" id="phoneNumber" name="phoneNumber" required>
                    </div>
                    <div class="form-group">
                        <label for="streetAddress">Street Address</label>
                        <input type="text" id="streetAddress" name="streetAddress" required>
                    </div>
                    <div class="form-group">
                        <label for="city">City</label>
                        <input type="text" id="city" name="city" required>
                    </div>
                    <div class="form-group">
                        <label for="state">State/Province</label>
                        <input type="text" id="state" name="state" required>
                    </div>
                    <div class="form-group">
                        <label for="postalCode">Postal Code</label>
                        <input type="text" id="postalCode" name="postalCode" required>
                    </div>
                    <div class="form-buttons">
                        <button type="submit" class="btn btn-primary">Save Address</button>
                        <button type="button" class="btn btn-secondary" onclick="cancelAddressForm()">Cancel</button>
                    </div>
                </form>
            </div>
        `;
        addressContainer.insertAdjacentHTML('beforeend', formHTML);
    }

    // Function to cancel address form
    window.cancelAddressForm = function() {
        const form = document.querySelector('.address-form');
        if (form) {
            form.remove();
        }
    };

    // Function to save address
    function saveAddress(event) {
        event.preventDefault();
        
        const formData = {
            name: document.getElementById('fullName').value,
            phone: document.getElementById('phoneNumber').value,
            street: document.getElementById('streetAddress').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zip: document.getElementById('postalCode').value,
            isDefault: true
        };

        // Get userId from hidden input or window.userData
        let userId = '';
        const userIdInput = document.getElementById('userId');
        if (userIdInput) {
            userId = userIdInput.value;
        } else if (window.userData && window.userData._id) {
            userId = window.userData._id;
        }
        if (!userId) {
            showToast('User ID not found.', 'error');
            return;
        }

        // Send data to server
        fetch(`/api/users/${userId}/addresses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
            credentials: 'include'
        })
        .then(response => response.json())
        .then(data => {
            if (data.success || (Array.isArray(data) && data.length > 0)) {
                cancelAddressForm();
                showToast('Address added successfully!');
                fetchAddresses();
            } else {
                showToast('Failed to add address. Please try again.', 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showToast('An error occurred. Please try again.', 'error');
        });
    }

    // Function to create address card
    function createAddressCard(address) {
        console.log("Creating card for address:", address); // Debug
        const card = document.createElement('div');
        card.className = 'address-card';
        card.innerHTML = `
            <div class="address-info">
                <h4>${address.name}</h4>
                <p>${address.phone}</p>
                <p>${address.street}</p>
                <p>${address.city}, ${address.state} ${address.zip}</p>
            </div>
            <div class="address-actions">
                <button class="btn btn-edit" data-id="${address._id || address.id}">Edit</button>
                <button class="btn btn-delete" data-id="${address._id || address.id}">Delete</button>
            </div>
        `;
        return card;
    }

    // Function to show toast message
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Add event listeners
    addAddressBtn.addEventListener('click', createAddressForm);
    document.addEventListener('submit', function(event) {
        if (event.target.id === 'newAddressForm') {
            saveAddress(event);
        }
    });
});

window.saveAddressModal = async function(event) {
    event.preventDefault();

    // Get user ID from hidden input
    const userId = document.getElementById('userId').value;

    // Gather form data
    const addressData = {
        name: document.getElementById('addressName').value,
        street: document.getElementById('streetAddress').value,
        apt: document.getElementById('aptSuite').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zip: document.getElementById('zipCode').value,
        isDefault: true // or let user choose
    };

    // Send to backend
    const response = await fetch(`/api/users/${userId}/addresses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addressData)
    });

    if (response.ok) {
        showToast('Address saved successfully!');
        window.location.reload();
    } else {
        showToast('Failed to save address.', 'error');
        console.log('Failed to save address:', await response.text());
    }
}

// Function to handle deleting an address by _id
function deleteAddressById(addressId) {
    const userId = document.getElementById('userId').value;
    fetch(`/api/users/${userId}/addresses/${addressId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(res => res.json())
    .then(data => {
        showToast('Address deleted successfully!');
        fetchAddresses();
    })
    .catch(err => {
        showToast('Failed to delete address.', 'error');
    });
}

let addressToDelete = null;

// Modal delete confirmation handlers
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const deleteModal = document.getElementById('deleteModal');

if (confirmDeleteBtn && cancelDeleteBtn && deleteModal) {
  confirmDeleteBtn.addEventListener('click', function() {
    if (addressToDelete) {
      deleteAddressById(addressToDelete);
      addressToDelete = null;
      deleteModal.style.display = "none";
    }
  });
  cancelDeleteBtn.addEventListener('click', function() {
    addressToDelete = null;
    deleteModal.style.display = "none";
  });
  // Optional: close modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === deleteModal) {
      addressToDelete = null;
      deleteModal.style.display = "none";
    }
  });
}
