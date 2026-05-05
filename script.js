// Initializing the cart state
let cartCount = 0;
let totalPrice = 0.00;

// Function to handle adding items to the cart
function addToCart(price) {
    // 1. Update the internal count and price
    cartCount++;
    totalPrice += price;

    // 2. Update the UI - Top Cart Counter
    const cartDisplay = document.getElementById('cart-count');
    if (cartDisplay) {
        cartDisplay.innerText = cartCount;
    }

    // 3. Update the UI - Bottom Total Price
    // We use .toFixed(2) to ensure it always looks like money (0.01)
    const totalDisplay = document.querySelector('footer span:last-child');
    if (totalDisplay) {
        totalDisplay.innerText = `€ ${totalPrice.toFixed(2).replace('.', ',')}`;
    }

    // Optional: Add a small feedback effect to the button
    console.log(`Item added! Total items: ${cartCount}, Total price: €${totalPrice.toFixed(2)}`);
}

// Wait for the HTML to load, then attach listeners to the buttons
document.addEventListener('DOMContentLoaded', () => {
    const addButtons = document.querySelectorAll('button');

    addButtons.forEach(button => {
        if (button.innerText.includes('+ Aggiungi')) {
            button.addEventListener('click', () => {
                // For your testing, we use the 0.01 price from the Orlay Console
                addToCart(0.01);
            });
        }
    });
});