const form = document.querySelector(".order-form");
const coffeeInput = form.elements.namedItem("coffee_type");
const selectedCoffee = new URLSearchParams(window.location.search).get("coffee")?.trim();

if (selectedCoffee && selectedCoffee.length <= coffeeInput.maxLength) {
    coffeeInput.value = selectedCoffee;
}

