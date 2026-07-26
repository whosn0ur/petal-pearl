document.addEventListener('DOMContentLoaded', function() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const creditCardForm = document.getElementById('credit-card-form');
    const orderButton = document.querySelector('.order-button');

    // Load cart items from localStorage
    console.log('Loading checkout items from localStorage...');
    const cartData = JSON.parse(localStorage.getItem('checkoutItems') || '[]');
    console.log('Cart data:', cartData);

    // Get the items from the first cart (since we're only dealing with one cart)
    const checkoutItems = cartData[0]?.items || [];
    console.log('Checkout items:', checkoutItems);

    const productList = document.querySelector('.product-list');
    console.log('Product list element:', productList);

    const subtotalElement = document.querySelector('.order-total-row:nth-child(1) .order-total-value');
    const shippingElement = document.querySelector('.order-total-row:nth-child(2) .order-total-value');
    const taxElement = document.querySelector('.order-total-row:nth-child(3) .order-total-value');
    const totalElement = document.querySelector('.total-row .order-total-value');

    // Clear existing product list
    productList.innerHTML = '';

    // Calculate totals
    let subtotal = 0;
    const shipping = 25.00;
    const taxRate = 0.14; // 14% tax rate

    // Add each item to the product list
    checkoutItems.forEach(item => {
        console.log('Processing item:', item);
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <div class="product-image">
                <img src="/images/${item.image}" alt="${item.name}">
            </div>
            <div class="product-details">
                <div class="product-name">${item.name}</div>
                <div class="product-quantity">Qty: ${item.quantity}</div>
                <div class="product-price">EGP ${itemTotal.toFixed(2)}</div>
            </div>
        `;
        productList.appendChild(productItem);
    });

    console.log('Final subtotal:', subtotal);

    // Calculate and update totals
    const tax = subtotal * taxRate;
    const total = subtotal + shipping + tax;

    // Update the summary values
    subtotalElement.textContent = `EGP ${subtotal.toFixed(2)}`;
    shippingElement.textContent = `EGP ${shipping.toFixed(2)}`;
    taxElement.textContent = `EGP ${tax.toFixed(2)}`;
    totalElement.textContent = `EGP ${total.toFixed(2)}`;

    // Store the totals for order submission
    window.checkoutTotals = {
        subtotal,
        shipping,
        tax,
        total
    };

    // Handle payment method selection
    paymentMethods.forEach(method => {
        method.addEventListener('click', () => {
            paymentMethods.forEach(m => m.classList.remove('active'));
            method.classList.add('active');
            
            if (method.id === 'credit-card') {
                creditCardForm.style.display = 'block';
            } else {
                creditCardForm.style.display = 'none';
            }
        });
    });

    // Handle order submission
    orderButton.addEventListener('click', async () => {
        // Get form values
        const email = document.getElementById('email').value;
        const firstName = document.getElementById('firstname').value;
        const lastName = document.getElementById('lastname').value;
        const address = document.getElementById('address').value;
        const city = document.getElementById('city').value;
        const country = document.getElementById('country').value;
        const postalCode = document.getElementById('postal').value;
        const phone = document.getElementById('phone').value;
        
        // Get selected payment method
        const activePaymentMethod = document.querySelector('.payment-method.active');
        const paymentMethod = activePaymentMethod ? activePaymentMethod.id : null;

        // Validate required fields
        if (!email || !firstName || !lastName || !address || !city || !country || !phone || !paymentMethod) {
            alert('Please fill in all required fields');
            return;
        }

        // If credit card is selected, validate card details
        if (paymentMethod === 'credit-card') {
            const cardNumber = document.getElementById('card-number').value;
            const expiry = document.getElementById('expiry').value;
            const cvv = document.getElementById('cvv').value;
            const cardholder = document.getElementById('cardholder').value;

            if (!cardNumber || !expiry || !cvv || !cardholder) {
                alert('Please fill in all payment details');
                return;
            }
        }

        // Get cart items and totals
        const cartData = JSON.parse(localStorage.getItem('checkoutItems') || '[]');
        const items = cartData[0]?.items || [];
        const { subtotal, shipping, tax, total } = window.checkoutTotals || {};

        try {
            // Create order
            const response = await fetch('/api/orders/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    address,
                    city,
                    country,
                    postalCode,
                    phone,
                    paymentMethod,
                    items,
                    subtotal,
                    shipping,
                    tax,
                    total
                })
            });

            const data = await response.json();

            if (data.success) {
                // Clear cart from localStorage
                localStorage.removeItem('checkoutItems');
                // Redirect to order confirmation page
                window.location.href = `/order-confirmation/${data.order.orderNumber}`;
            } else {
                alert(data.message || 'Error creating order');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error creating order. Please try again.');
        }
    });

    // Apply discount code
    const applyDiscountButton = document.querySelector('#discount + .button');
    applyDiscountButton.addEventListener('click', () => {
        const discountCode = document.getElementById('discount').value;
        
        if (!discountCode) {
            alert('Please enter a discount code');
            return;
        }
        
        // In a real app, this would validate the code against an API
        alert('Discount code applied!');
    });
});

// Return to cart button
const returnToCartButton = document.querySelector('.button-secondary');
returnToCartButton.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Returning to cart...');
});

// Update shipping cost when shipping method changes

const shippingCost = document.querySelectorAll('.order-total-row')[1].querySelector('.order-total-value');
const totalCost = document.querySelector('.total-row .order-total-value');

standardShipping.addEventListener('change', () => {
    if (standardShipping.checked) {
        shippingCost.textContent = '$5.00';
        totalCost.textContent = '$123.77';
    }
});

expressShipping.addEventListener('change', () => {
    if (expressShipping.checked) {
        shippingCost.textContent = '$15.00';
        totalCost.textContent = '$133.77';
    }
});

document.addEventListener('DOMContentLoaded', async function() {
    try {
        // Replace USER_ID with the actual user ID from your session or context
        const userId = window.userData && window.userData._id;
        if (!userId) return;
        const res = await fetch(`/api/users/${userId}/addresses`, { credentials: 'include' });
        const addresses = await res.json();
        if (addresses.length > 0) {
            const address = addresses.find(addr => addr.isDefault) || addresses[0];
            // Autofill the form fields
            document.getElementById('firstname').value = address.name || '';
            document.getElementById('address').value = address.street || '';
            document.getElementById('city').value = address.city || '';
            document.getElementById('postal').value = address.zip || '';
            document.getElementById('phone').value = address.phone || '';
            document.getElementById('country').value = address.country || 'egypt';
        }
    } catch (err) {
        console.error('Could not fetch addresses', err);
    }
});
