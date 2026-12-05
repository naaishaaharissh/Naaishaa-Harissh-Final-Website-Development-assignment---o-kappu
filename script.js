// =====================================================
// KAPPU WEBSITE - script.js
// Everything on the page that moves or reacts is here.
// Sections:
//   1. Menu data
//   2. Finding elements on the page
//   3. Helper functions (prices, messages)
//   4. Menu cards, tabs and search
//   5. The cart
//   6. Opening and closing panels and pop-ups
//   7. Checkout form and validation
//   8. Contact form
//   9. Gallery enlargement
//  10. Navigation, scroll reveal and start-up
// =====================================================


// ---------- 1. MENU DATA ----------
// Each drink is an object inside the menuItems array.
// price: the price in rupees (for Hot/Iced drinks this is the Hot price).
// hasOptions: true means the drink can be chosen Hot or Iced.
//        The Iced price is "icedPrice". To change a price, edit the number.

const menuItems = [
    // Classic Coffees
    // Drinks with two prices (Hot / Iced) use hasOptions: true.
    // Drinks with one price use hasOptions: false.
    { name: 'Americano', category: 'classic', hasOptions: true, price: 140, icedPrice: 150, note: '' },
    { name: 'Cappuccino', category: 'classic', hasOptions: false, price: 160, icedPrice: 0, note: '' },
    { name: 'Cortado', category: 'classic', hasOptions: true, price: 140, icedPrice: 160, note: '' },
    { name: 'Espresso', category: 'classic', hasOptions: false, price: 120, icedPrice: 0, note: '' },
    { name: 'Flat White', category: 'classic', hasOptions: false, price: 170, icedPrice: 0, note: '' },
    { name: 'Latte', category: 'classic', hasOptions: true, price: 160, icedPrice: 180, note: '' },
    { name: 'Macchiato', category: 'classic', hasOptions: false, price: 140, icedPrice: 0, note: '' },
    { name: 'Mocha', category: 'classic', hasOptions: true, price: 210, icedPrice: 230, note: '' },
    { name: 'Spanish Latte', category: 'classic', hasOptions: true, price: 190, icedPrice: 210, note: '' },

    // Manual Brews
    { name: 'AeroPress', category: 'manual', hasOptions: true, price: 180, icedPrice: 200, note: '' },
    { name: 'Chemex', category: 'manual', hasOptions: true, price: 180, icedPrice: 200, note: '' },
    { name: 'French Press', category: 'manual', hasOptions: true, price: 180, icedPrice: 200, note: '' },
    { name: 'V60 Pour Over', category: 'manual', hasOptions: true, price: 180, icedPrice: 200, note: '' },

    // Cold Brews
    { name: 'Classic Cold Brew', category: 'cold', hasOptions: false, price: 220, icedPrice: 0, note: 'House brew, 24-hour steep.' },
    { name: 'Coconut Cold Brew', category: 'cold', hasOptions: false, price: 250, icedPrice: 0, note: 'Classic cold brew, coconut water.' },
    { name: 'Cranberry Cold Brew', category: 'cold', hasOptions: false, price: 250, icedPrice: 0, note: 'Classic cold brew, cranberry juice.' },
    { name: 'Orange Cold Brew', category: 'cold', hasOptions: false, price: 250, icedPrice: 0, note: 'Classic cold brew, in-house orange puree.' },
    { name: 'Barrel-Aged Cold Brew', category: 'cold', hasOptions: false, price: 300, icedPrice: 0, note: 'Barrel-aged beans, 28-hour steep.' },

    // Espresso Specials
    { name: 'Espresso Ginger Ale', category: 'espresso', hasOptions: false, price: 180, icedPrice: 0, note: '' },
    { name: 'Espresso Tonic', category: 'espresso', hasOptions: false, price: 180, icedPrice: 0, note: '' },

    // Matcha
    { name: 'Matcha Latte', category: 'matcha', hasOptions: true, price: 210, icedPrice: 230, note: '' },

    // Chocolate Drinks
    { name: 'Cold Chocolate', category: 'chocolate', hasOptions: false, price: 250, icedPrice: 0, note: '' },
    { name: 'Hot Chocolate', category: 'chocolate', hasOptions: false, price: 230, icedPrice: 0, note: '' }
];

// Nice names and small notes for each category
const categoryNames = {
    classic: 'Classic Coffees',
    manual: 'Manual Brews',
    cold: 'Cold Brews',
    espresso: 'Espresso Specials',
    matcha: 'Matcha',
    chocolate: 'Chocolate Drinks'
};

const categoryNotes = {
    classic: 'Where a drink has two prices, choose Hot or Iced.',
    manual: 'Choose Hot or Iced. Ask us for available microlots and bean options.',
    cold: '',
    espresso: '',
    matcha: '',
    chocolate: ''
};

// Drinks shown in the "Featured drinks" section (one from four categories)
const featuredNames = ['Cappuccino', 'V60 Pour Over', 'Classic Cold Brew', 'Matcha Latte'];

// Where order requests are sent (email fallback, there is no backend)
const kappuEmail = 'okappuhsr@gmail.com';


// ---------- 2. FINDING ELEMENTS ON THE PAGE ----------

const menuGrid = document.getElementById('menu-grid');
const featuredGrid = document.getElementById('featured-grid');
const searchInput = document.getElementById('menu-search');
const noResults = document.getElementById('no-results');
const categoryNote = document.getElementById('category-note');

const cartButton = document.getElementById('cart-button');
const cartCount = document.getElementById('cart-count');
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');
const cartList = document.getElementById('cart-list');
const cartEmpty = document.getElementById('cart-empty');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal = document.getElementById('cart-total');
const cartPending = document.getElementById('cart-pending');

const siteView = document.getElementById('site-view');
const checkoutView = document.getElementById('checkout-view');
const stickyOrder = document.getElementById('sticky-order');

const summaryList = document.getElementById('summary-list');
const summarySubtotal = document.getElementById('summary-subtotal');
const summaryTotal = document.getElementById('summary-total');
const summaryPending = document.getElementById('summary-pending');
const summaryDelivery = document.getElementById('summary-delivery');

const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
const orderModal = document.getElementById('order-modal');
const orderSummaryText = document.getElementById('order-summary-text');

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');

const navLinks = document.getElementById('nav-links');
const menuToggle = document.getElementById('menu-toggle');


// ---------- VARIABLES THAT CHANGE WHILE THE PAGE IS OPEN ----------

let activeCategory = 'classic';   // which menu tab is open
let cartItems = [];               // the cart: an array of objects
let toastTimer = null;            // remembers the pop-up timer
let orderMailLink = '';           // the mailto link for the order


// ---------- 3. HELPER FUNCTIONS ----------

// Turns a price number into text. 0 means the price is not confirmed.
function priceLabel(price) {
    if (price === 0) {
        return '[PRICE TO CONFIRM]';
    }
    return '₹' + price;
}

// Shows the small add-to-cart pop-up for two seconds
function showToast(message) {
    toastText.textContent = message;
    toast.classList.add('show');

    if (toastTimer !== null) {
        clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
        toast.classList.remove('show');
    }, 2200);
}

// Finds a drink in menuItems by its name
function findMenuItem(name) {
    for (let i = 0; i < menuItems.length; i++) {
        if (menuItems[i].name === name) {
            return menuItems[i];
        }
    }
    return null;
}


// ---------- 4. MENU CARDS, TABS AND SEARCH ----------

// Builds one drink card using createElement
function createMenuCard(item) {
    const card = document.createElement('div');
    card.classList.add('menu-card');

    let chosenOption = '';
    let quantity = 1;
    if (item.hasOptions) {
        chosenOption = 'Hot';
    }

    // The price that matches the chosen option
    function currentPrice() {
        if (item.hasOptions && chosenOption === 'Iced') {
            return item.icedPrice;
        }
        return item.price;
    }

    const categoryLabel = document.createElement('p');
    categoryLabel.classList.add('card-category');
    categoryLabel.textContent = categoryNames[item.category];

    const title = document.createElement('h3');
    title.textContent = item.name;

    const priceElement = document.createElement('p');
    priceElement.classList.add('card-price');

    // Updates the price text when the option changes
    function refreshPrice() {
        priceElement.textContent = priceLabel(currentPrice());
        if (currentPrice() === 0) {
            priceElement.classList.add('price-pending');
        } else {
            priceElement.classList.remove('price-pending');
        }
    }

    card.append(categoryLabel);
    card.append(title);

    if (item.note !== '') {
        const note = document.createElement('p');
        note.classList.add('card-note');
        note.textContent = item.note;
        card.append(note);
    }

    card.append(priceElement);
    refreshPrice();

    // Hot / Iced buttons (only for drinks that have both)
    if (item.hasOptions) {
        const optionRow = document.createElement('div');
        optionRow.classList.add('option-row');
        const optionButtons = [];
        const optionLabels = ['Hot', 'Iced'];

        for (let i = 0; i < optionLabels.length; i++) {
            const label = optionLabels[i];
            const button = document.createElement('button');
            button.type = 'button';
            button.classList.add('option-button');
            button.textContent = label;
            if (label === chosenOption) {
                button.classList.add('active');
            }

            button.addEventListener('click', function () {
                chosenOption = label;
                for (let j = 0; j < optionButtons.length; j++) {
                    optionButtons[j].classList.remove('active');
                }
                button.classList.add('active');
                refreshPrice();
            });

            optionButtons.push(button);
            optionRow.append(button);
        }
        card.append(optionRow);
    }

    // Quantity controls: minus, number, plus
    const quantityRow = document.createElement('div');
    quantityRow.classList.add('quantity-row');

    const minusButton = document.createElement('button');
    minusButton.type = 'button';
    minusButton.classList.add('quantity-button');
    minusButton.textContent = '−';
    minusButton.setAttribute('aria-label', 'Decrease quantity');

    const quantityNumber = document.createElement('span');
    quantityNumber.classList.add('quantity-number');
    quantityNumber.textContent = quantity;

    const plusButton = document.createElement('button');
    plusButton.type = 'button';
    plusButton.classList.add('quantity-button');
    plusButton.textContent = '+';
    plusButton.setAttribute('aria-label', 'Increase quantity');

    minusButton.addEventListener('click', function () {
        if (quantity > 1) {
            quantity = quantity - 1;
            quantityNumber.textContent = quantity;
        }
    });

    plusButton.addEventListener('click', function () {
        if (quantity < 20) {
            quantity = quantity + 1;
            quantityNumber.textContent = quantity;
        }
    });

    quantityRow.append(minusButton);
    quantityRow.append(quantityNumber);
    quantityRow.append(plusButton);
    card.append(quantityRow);

    // Add to Cart button
    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.classList.add('button');
    addButton.classList.add('button-gold');
    addButton.textContent = 'Add to Cart';

    addButton.addEventListener('click', function () {
        addToCart(item.name, chosenOption, currentPrice(), quantity);

        let message = 'Added: ' + item.name;
        if (chosenOption !== '') {
            message = message + ' (' + chosenOption + ')';
        }
        showToast(message);

        // Reset the quantity for the next order
        quantity = 1;
        quantityNumber.textContent = quantity;
    });

    card.append(addButton);
    return card;
}

// Draws the four featured cards on the homepage
function renderFeatured() {
    featuredGrid.textContent = '';
    for (let i = 0; i < featuredNames.length; i++) {
        const item = findMenuItem(featuredNames[i]);
        if (item !== null) {
            featuredGrid.append(createMenuCard(item));
        }
    }
}

// Marks the right tab as active
function updateTabs() {
    const tabs = document.querySelectorAll('.tab-button');
    const searching = searchInput.value.trim() !== '';

    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    if (!searching) {
        document.getElementById('tab-' + activeCategory).classList.add('active');
    }
}

// Draws the menu cards for the open tab, or for the search words
function renderMenu() {
    menuGrid.textContent = '';
    const searchText = searchInput.value.trim().toLowerCase();
    let shown = 0;

    for (let i = 0; i < menuItems.length; i++) {
        const item = menuItems[i];
        let matches = false;

        if (searchText === '') {
            // No search words: show the open tab
            matches = item.category === activeCategory;
        } else {
            // Search words: look through every category by name
            matches = item.name.toLowerCase().indexOf(searchText) !== -1;
        }

        if (matches) {
            menuGrid.append(createMenuCard(item));
            shown = shown + 1;
        }
    }

    if (shown === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }

    if (searchText === '') {
        categoryNote.textContent = categoryNotes[activeCategory];
    } else {
        categoryNote.textContent = 'Showing matches from every category.';
    }
    updateTabs();
}

// Tab buttons: each one opens its category
const tabCategories = ['classic', 'manual', 'cold', 'espresso', 'matcha', 'chocolate'];

for (let i = 0; i < tabCategories.length; i++) {
    const category = tabCategories[i];
    document.getElementById('tab-' + category).addEventListener('click', function () {
        activeCategory = category;
        searchInput.value = '';
        renderMenu();
    });
}

// Search box. The keydown event happens BEFORE the letter is added to the
// box, so setTimeout waits a moment and then reads the updated text.
searchInput.addEventListener('keydown', function () {
    setTimeout(renderMenu, 10);
});

// "Order a manual brew" link in the brewing section opens the Manual Brews tab
document.getElementById('go-manual-brews').addEventListener('click', function () {
    activeCategory = 'manual';
    searchInput.value = '';
    renderMenu();
});


// ---------- 5. THE CART ----------

// Adds a drink. If the same drink and option is already there, adds to its quantity.
function addToCart(name, option, price, quantity) {
    let found = false;

    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].name === name && cartItems[i].option === option) {
            cartItems[i].quantity = cartItems[i].quantity + quantity;
            found = true;
        }
    }

    if (!found) {
        cartItems.push({
            name: name,
            option: option,
            price: price,
            quantity: quantity
        });
    }
    refreshCart();
}

// Changes the quantity of one cart row. If it reaches 0, the row is removed.
function changeQuantity(index, change) {
    cartItems[index].quantity = cartItems[index].quantity + change;
    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }
    refreshCart();
}

function removeItem(index) {
    cartItems.splice(index, 1);
    refreshCart();
}

// Adds up the cart. Drinks without a confirmed price are counted separately.
function calculateTotals() {
    let subtotal = 0;
    let pendingCount = 0;
    let drinkCount = 0;

    for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i];
        drinkCount = drinkCount + item.quantity;
        if (item.price === 0) {
            pendingCount = pendingCount + item.quantity;
        } else {
            subtotal = subtotal + item.price * item.quantity;
        }
    }

    return { subtotal: subtotal, pendingCount: pendingCount, drinkCount: drinkCount };
}

// The text shown for a total, e.g. "₹0 + TBC" when some prices are missing
function totalText(totals) {
    let text = '₹' + totals.subtotal;
    if (totals.pendingCount > 0) {
        text = text + ' + TBC';
    }
    return text;
}

function pendingText(totals) {
    if (totals.pendingCount > 0) {
        return totals.pendingCount + ' drink(s) have no confirmed price yet (TBC = to be confirmed), so this total is not final. Kappu will confirm the final amount.';
    }
    return '';
}

// Builds one row of the cart panel
function createCartRow(index) {
    const item = cartItems[index];

    const row = document.createElement('li');
    row.classList.add('cart-item');

    const nameLine = document.createElement('div');
    nameLine.classList.add('cart-item-name');
    const nameText = document.createElement('span');
    nameText.textContent = item.name;
    const lineTotal = document.createElement('span');
    if (item.price === 0) {
        lineTotal.textContent = 'TBC';
    } else {
        lineTotal.textContent = '₹' + item.price * item.quantity;
    }
    nameLine.append(nameText);
    nameLine.append(lineTotal);

    const detail = document.createElement('p');
    detail.classList.add('cart-item-detail');
    let detailText = priceLabel(item.price);
    if (item.price !== 0) {
        detailText = detailText + ' each';
    }
    if (item.option !== '') {
        detailText = item.option + ' · ' + detailText;
    }
    detail.textContent = detailText;

    const controls = document.createElement('div');
    controls.classList.add('cart-item-controls');

    const minusButton = document.createElement('button');
    minusButton.type = 'button';
    minusButton.classList.add('quantity-button');
    minusButton.textContent = '−';
    minusButton.setAttribute('aria-label', 'Decrease quantity of ' + item.name);
    minusButton.addEventListener('click', function () {
        changeQuantity(index, -1);
    });

    const quantityNumber = document.createElement('span');
    quantityNumber.classList.add('quantity-number');
    quantityNumber.textContent = item.quantity;

    const plusButton = document.createElement('button');
    plusButton.type = 'button';
    plusButton.classList.add('quantity-button');
    plusButton.textContent = '+';
    plusButton.setAttribute('aria-label', 'Increase quantity of ' + item.name);
    plusButton.addEventListener('click', function () {
        changeQuantity(index, 1);
    });

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.classList.add('remove-button');
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', function () {
        removeItem(index);
    });

    controls.append(minusButton);
    controls.append(quantityNumber);
    controls.append(plusButton);
    controls.append(removeButton);

    row.append(nameLine);
    row.append(detail);
    row.append(controls);
    return row;
}

// Redraws everything that shows the cart: the badge, the panel and the checkout summary
function refreshCart() {
    const totals = calculateTotals();

    // Number on the cart icon
    cartCount.textContent = totals.drinkCount;

    // Cart panel
    cartList.textContent = '';
    for (let i = 0; i < cartItems.length; i++) {
        cartList.append(createCartRow(i));
    }
    if (cartItems.length === 0) {
        cartEmpty.classList.remove('hidden');
    } else {
        cartEmpty.classList.add('hidden');
    }
    cartSubtotal.textContent = '₹' + totals.subtotal;
    cartTotal.textContent = totalText(totals);
    cartPending.textContent = pendingText(totals);

    // Checkout summary
    summaryList.textContent = '';
    if (cartItems.length === 0) {
        const emptyRow = document.createElement('li');
        emptyRow.classList.add('summary-empty');
        emptyRow.textContent = 'Your cart is empty.';
        summaryList.append(emptyRow);
    }
    for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i];
        const row = document.createElement('li');
        const left = document.createElement('span');
        let leftText = item.name;
        if (item.option !== '') {
            leftText = leftText + ' (' + item.option + ')';
        }
        left.textContent = leftText + ' × ' + item.quantity;
        const right = document.createElement('span');
        if (item.price === 0) {
            right.textContent = 'TBC';
        } else {
            right.textContent = '₹' + item.price * item.quantity;
        }
        row.append(left);
        row.append(right);
        summaryList.append(row);
    }
    summarySubtotal.textContent = '₹' + totals.subtotal;
    summaryTotal.textContent = totalText(totals);
    summaryPending.textContent = pendingText(totals);
}


// ---------- 6. OPENING AND CLOSING PANELS ----------

function openCart() {
    cartPanel.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCart() {
    cartPanel.classList.remove('open');
    cartOverlay.classList.remove('open');
}

cartButton.addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('cart-continue').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Checkout is a full-page-style view inside the same page.
// The cart array stays in memory, so nothing is lost.
function showCheckout() {
    closeCart();
    siteView.classList.add('hidden');
    checkoutView.classList.remove('hidden');
    stickyOrder.classList.add('hidden');
    window.scrollTo(0, 0);
}

function hideCheckout() {
    checkoutView.classList.add('hidden');
    siteView.classList.remove('hidden');
    stickyOrder.classList.remove('hidden');
}

document.getElementById('cart-checkout').addEventListener('click', function () {
    if (cartItems.length === 0) {
        showToast('Your cart is empty. Add a drink first.');
        return;
    }
    showCheckout();
});

document.getElementById('checkout-back').addEventListener('click', function () {
    hideCheckout();
    window.location.hash = '#menu';
});

function closeOrderModal() {
    orderModal.classList.remove('open');
}

document.getElementById('close-order-modal').addEventListener('click', closeOrderModal);

// Clicking the dark area around the pop-up also closes it
orderModal.addEventListener('click', function (event) {
    if (event.target === orderModal) {
        closeOrderModal();
    }
});

document.getElementById('send-order-email').addEventListener('click', function () {
    window.location.href = orderMailLink;
});


// ---------- 7. CHECKOUT FORM AND VALIDATION ----------

// Shows a red message under a field
function showError(fieldId, message) {
    document.getElementById(fieldId + '-error').textContent = message;
    document.getElementById(fieldId).classList.add('input-error');
}

function clearError(fieldId) {
    document.getElementById(fieldId + '-error').textContent = '';
    document.getElementById(fieldId).classList.remove('input-error');
}

// True only if the text is not empty and every character is 0 to 9
function isDigitsOnly(text) {
    if (text.length === 0) {
        return false;
    }
    for (let i = 0; i < text.length; i++) {
        const character = text.charAt(i);
        if (character < '0' || character > '9') {
            return false;
        }
    }
    return true;
}

// Simple email check: something@something.something with no spaces
function isValidEmail(text) {
    const atPosition = text.indexOf('@');
    const dotPosition = text.lastIndexOf('.');

    if (text.indexOf(' ') !== -1) {
        return false;
    }
    return atPosition > 0 && dotPosition > atPosition + 1 && dotPosition < text.length - 1;
}

// Each check returns true (fine) or false (error shown)
function checkRequired(fieldId, message) {
    const value = document.getElementById(fieldId).value.trim();
    if (value === '') {
        showError(fieldId, message);
        return false;
    }
    clearError(fieldId);
    return true;
}

function checkMobile(fieldId) {
    const value = document.getElementById(fieldId).value.trim();
    if (value === '') {
        showError(fieldId, 'Please enter your mobile number.');
        return false;
    }
    if (!isDigitsOnly(value) || value.length !== 10) {
        showError(fieldId, 'Enter a 10-digit mobile number, digits only.');
        return false;
    }
    clearError(fieldId);
    return true;
}

function checkEmail(fieldId) {
    const value = document.getElementById(fieldId).value.trim();
    if (value === '') {
        showError(fieldId, 'Please enter your email address.');
        return false;
    }
    if (!isValidEmail(value)) {
        showError(fieldId, 'Enter a valid email, like name@example.com.');
        return false;
    }
    clearError(fieldId);
    return true;
}

function checkPin(fieldId) {
    const value = document.getElementById(fieldId).value.trim();
    if (value === '') {
        showError(fieldId, 'Please enter your PIN code.');
        return false;
    }
    if (!isDigitsOnly(value) || value.length !== 6) {
        showError(fieldId, 'Enter a 6-digit PIN code.');
        return false;
    }
    clearError(fieldId);
    return true;
}

// Takeaway or Delivery: show the matching fields
const takeawayRadio = document.getElementById('type-takeaway');
const deliveryRadio = document.getElementById('type-delivery');
const takeawayFields = document.getElementById('takeaway-fields');
const deliveryFields = document.getElementById('delivery-fields');

function updateOrderType() {
    if (deliveryRadio.checked) {
        deliveryFields.classList.remove('hidden');
        takeawayFields.classList.add('hidden');
        summaryDelivery.classList.remove('hidden');
    } else {
        deliveryFields.classList.add('hidden');
        takeawayFields.classList.remove('hidden');
        summaryDelivery.classList.add('hidden');
    }
}

takeawayRadio.addEventListener('click', updateOrderType);
deliveryRadio.addEventListener('click', updateOrderType);

// Reads the form and cart and returns the order as an array of text lines
function buildOrderLines() {
    const totals = calculateTotals();
    const lines = [];

    lines.push('ORDER REQUEST (sent from the Kappu student website project)');
    lines.push('Name: ' + document.getElementById('co-name').value.trim());
    lines.push('Mobile: ' + document.getElementById('co-mobile').value.trim());
    lines.push('Email: ' + document.getElementById('co-email').value.trim());

    if (deliveryRadio.checked) {
        lines.push('Order type: Home Delivery');
        let address = document.getElementById('co-house').value.trim();
        address = address + ', ' + document.getElementById('co-street').value.trim();
        address = address + ', ' + document.getElementById('co-area').value.trim();
        const landmark = document.getElementById('co-landmark').value.trim();
        if (landmark !== '') {
            address = address + ' (Landmark: ' + landmark + ')';
        }
        address = address + ', ' + document.getElementById('co-city').value.trim();
        address = address + ' - ' + document.getElementById('co-pin').value.trim();
        lines.push('Delivery address: ' + address);
    } else {
        lines.push('Order type: Takeaway');
        lines.push('Preferred collection time: ' + document.getElementById('co-time').value);
    }

    lines.push('Payment preference: [PAYMENT METHOD TO CONFIRM]');
    lines.push('Items:');

    for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i];
        let itemLine = '- ' + item.name;
        if (item.option !== '') {
            itemLine = itemLine + ' (' + item.option + ')';
        }
        itemLine = itemLine + ' x ' + item.quantity;
        if (item.price === 0) {
            itemLine = itemLine + ' - price to confirm';
        } else {
            itemLine = itemLine + ' - ₹' + item.price * item.quantity;
        }
        lines.push(itemLine);
    }

    lines.push('Subtotal: ₹' + totals.subtotal);
    if (deliveryRadio.checked) {
        lines.push('Delivery charge: to be confirmed by Kappu');
    }
    lines.push('Total: ' + totalText(totals));
    if (totals.pendingCount > 0) {
        lines.push('Note: some drinks have no confirmed price yet.');
    }
    return lines;
}

// When the checkout form is submitted
document.getElementById('checkout-form').addEventListener('submit', function (event) {
    // Stop the browser from reloading the page
    event.preventDefault();

    let allGood = true;

    if (!checkRequired('co-name', 'Please enter your full name.')) {
        allGood = false;
    }
    if (!checkMobile('co-mobile')) {
        allGood = false;
    }
    if (!checkEmail('co-email')) {
        allGood = false;
    }

    if (deliveryRadio.checked) {
        if (!checkRequired('co-house', 'Please enter your house or flat number.')) {
            allGood = false;
        }
        if (!checkRequired('co-street', 'Please enter your street address.')) {
            allGood = false;
        }
        if (!checkRequired('co-area', 'Please enter your area.')) {
            allGood = false;
        }
        if (!checkRequired('co-city', 'Please enter your city.')) {
            allGood = false;
        }
        if (!checkPin('co-pin')) {
            allGood = false;
        }
    } else {
        if (!checkRequired('co-time', 'Please choose a collection time.')) {
            allGood = false;
        }
    }

    const checkoutError = document.getElementById('checkout-error');
    if (cartItems.length === 0) {
        checkoutError.textContent = 'Your cart is empty. Go back to the menu and add a drink.';
        allGood = false;
    } else {
        checkoutError.textContent = '';
    }

    if (!allGood) {
        return;
    }

    // Everything is valid: show the order summary pop-up
    const lines = buildOrderLines();
    orderSummaryText.textContent = '';
    for (let i = 0; i < lines.length; i++) {
        const line = document.createElement('p');
        line.textContent = lines[i];
        orderSummaryText.append(line);
    }

    // Prepare the email fallback (opens when the person presses the button)
    orderMailLink = 'mailto:' + kappuEmail
        + '?subject=' + encodeURIComponent('Order request from the Kappu website')
        + '&body=' + encodeURIComponent(lines.join('\n'));

    orderModal.classList.add('open');
});


// ---------- 8. CONTACT FORM ----------

document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();

    let allGood = true;
    const success = document.getElementById('contact-success');
    success.textContent = '';

    if (!checkRequired('cf-name', 'Please enter your full name.')) {
        allGood = false;
    }
    if (!checkEmail('cf-email')) {
        allGood = false;
    }
    if (!checkMobile('cf-mobile')) {
        allGood = false;
    }

    const message = document.getElementById('cf-message').value.trim();
    if (message.length < 10) {
        showError('cf-message', 'Please write a message of at least 10 characters.');
        allGood = false;
    } else {
        clearError('cf-message');
    }

    if (!allGood) {
        return;
    }

    // No backend, so the message is sent through the person's email app
    const body = 'Name: ' + document.getElementById('cf-name').value.trim()
        + '\nEmail: ' + document.getElementById('cf-email').value.trim()
        + '\nMobile: ' + document.getElementById('cf-mobile').value.trim()
        + '\n\n' + message;

    success.textContent = 'Opening your email app. Press send there to reach Kappu.';
    window.location.href = 'mailto:' + kappuEmail
        + '?subject=' + encodeURIComponent('Message from the Kappu website')
        + '&body=' + encodeURIComponent(body);
});


// ---------- 9. GALLERY ENLARGEMENT ----------

const galleryImages = document.querySelectorAll('.gallery-image');

for (let i = 0; i < galleryImages.length; i++) {
    const image = galleryImages[i];
    image.addEventListener('click', function () {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add('open');
    });
}

function closeLightbox() {
    lightbox.classList.remove('open');
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);

// Clicking the dark background closes the photo
lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});


// ---------- 10. NAVIGATION, SCROLL REVEAL AND START-UP ----------

// Hamburger button on phones
menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    if (navLinks.classList.contains('open')) {
        menuToggle.textContent = '✕';
    } else {
        menuToggle.textContent = '☰';
    }
});

function closeMobileMenu() {
    navLinks.classList.remove('open');
    menuToggle.textContent = '☰';
}

// Every link that jumps to a section: close the mobile menu,
// and leave the checkout view if it is open.
const sectionLinks = document.querySelectorAll('a[href^="#"]');

for (let i = 0; i < sectionLinks.length; i++) {
    sectionLinks[i].addEventListener('click', function () {
        closeMobileMenu();
        if (!checkoutView.classList.contains('hidden')) {
            hideCheckout();
        }
    });
}

// Escape key closes whatever is open
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeLightbox();
        closeOrderModal();
        closeCart();
        closeMobileMenu();
    }
});

// Scroll reveal: when an element comes into view, add the class "visible"
function revealOnScroll() {
    const revealItems = document.querySelectorAll('.reveal');

    for (let i = 0; i < revealItems.length; i++) {
        const box = revealItems[i].getBoundingClientRect();
        // Skip items that are hidden (height 0), e.g. while checkout is open
        if (box.height > 0 && box.top < window.innerHeight - 60) {
            revealItems[i].classList.add('visible');
        }
    }
}

window.addEventListener('scroll', revealOnScroll);

// Start-up: build the cards, set the cart, and play the entrance animation
document.body.classList.add('js-enabled');
renderFeatured();
renderMenu();
refreshCart();
updateOrderType();
setTimeout(revealOnScroll, 100);
