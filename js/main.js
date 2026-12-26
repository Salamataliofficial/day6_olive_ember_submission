/* Day 6 — Interactive menu filter */
const filterControls = document.getElementById("menu-filter");
const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card[data-category]");
const filterStatus = document.getElementById("menu-filter-status");

// Display a card only when its category matches the chosen button.
function applyFilter(category) {
    let visibleCount = 0;

    menuCards.forEach(function (card) {
        const matches = category === "all" || card.dataset.category === category;
        card.hidden = !matches;

        if (matches) {
            visibleCount++;
        }
    });

    // Keep exactly one button highlighted and announce its selected state.
    filterButtons.forEach(function (button) {
        const selected = button.dataset.filter === category;
        button.setAttribute("aria-pressed", String(selected));
    });

    // Update the result count without changing the focus or reloading the page.
    filterStatus.textContent = "Showing " + visibleCount + " of " + menuCards.length + " dishes";
}

// The same click listener works each time a visitor selects a category.
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        applyFilter(button.dataset.filter);
    });
});

// The menu stays fully readable when JavaScript is unavailable.
// Only reveal the interactive controls after they are ready.
applyFilter("all");
filterControls.hidden = false;
