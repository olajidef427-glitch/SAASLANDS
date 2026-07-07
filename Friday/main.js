// ========== HAMBURGER MENU TOGGLE ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
//===========effect on the hero-container profile images=======//
const profileImages =
document.querySelectorAll('.hero-container img');

profileImages.forEach((img, index) => {

    let position = 0;

    setInterval(() => {
        position += 0.07;

        img.style.transform =
            `translateY(${Math.sin(position + index) * 5}px)`;
    }, 20);

});

const navbar =
document.querySelector('.navbar');

window.addEventListener('scroll', () => {

    if(window.scrollY > 100){

        navbar.style.background =
            "rgba(0,0,0,.9)";

        navbar.style.backdropFilter =
            "blur(10px)";

        navbar.style.position =
            "fixed";

        navbar.style.width =
            "100%";

        navbar.style.zIndex =
            "1000";

    } else {

        navbar.style.background =
            "transparent";

        navbar.style.position =
            "relative";
    }
});
// Accordion Logic for Frequently Asked Questions
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const currentFaqItem = button.parentElement;
    const isAlreadyActive = currentFaqItem.classList.contains('active');

    // Close all open accordion panels explicitly before opening a new one
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });

    // If it wasn't already active, add the active styling layout configuration
    if (!isAlreadyActive) {
      currentFaqItem.classList.add('active');
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('toggle');
    
    // Target the pricing headers inside your cards
    const cardOnePriceHead = document.querySelector('.card-one h1');
    const cardTwoPriceHead = document.querySelector('.card-two h1');
    const cardThreePriceHead = document.querySelector('.card-three h1');

    // Define the base monthly prices based on your HTML text
    const prices = {
        starter: 15,
        pro: 39,
        enterprise: 79
    };

    // Calculate annual monthly rates (saving 20%)
    const annualPrices = {
        starter: Math.round(prices.starter * 0.8),       // $12
        pro: Math.round(prices.pro * 0.8),               // $31
        enterprise: Math.round(prices.enterprise * 0.8)  // $63
    };

    // Keep track of state (Assuming checkbox checked = Monthly, unchecked = Annual)
    toggle.checked = true;

    toggle.addEventListener('change', () => {
        if (toggle.checked) {
            // Revert back to Monthly prices exactly matching your HTML structure
            cardOnePriceHead.innerHTML = `$${prices.starter}<small>/month</small>`;
            cardTwoPriceHead.innerHTML = `<span>$${prices.pro}</span><small>/month</small>`;
            cardThreePriceHead.innerHTML = `<span>$${prices.enterprise}</span><small>/month</small>`;
        } else {
            // Apply Annual prices and change the label to /year
            cardOnePriceHead.innerHTML = `$${annualPrices.starter}<small>/year</small>`;
            cardTwoPriceHead.innerHTML = `<span>$${annualPrices.pro}</span><small>/year</small>`;
            cardThreePriceHead.innerHTML = `<span>$${annualPrices.enterprise}</span><small>/year</small>`;
        }
    });
});