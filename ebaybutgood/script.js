chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "sortListings") {
        sortListings(message.weights);
        sendResponse({ status: "success" });
    }
});

function calculateUtility(priceUtility, conditionUtility, distanceUtility, weights) {
    const total = weights.price + weights.condition + weights.distance;
    if (total === 0) return 0;

    return (
        (weights.price / total) * priceUtility +
        (weights.condition / total) * conditionUtility +
        (weights.distance / total) * distanceUtility
    );
}

function getConditionUtility(conditionText) {
    if (!conditionText) return 0.5;
    const lower = conditionText.toLowerCase();
    if (lower.includes("new")) return 1.0;
    if (lower.includes("refurbished")) return 0.7;
    if (lower.includes("used") || lower.includes("pre-owned")) return 0.4;
    return 0.5;
}

function sortListings(weights) {
    // Select eBay listing elements
    const rawItems = [...document.querySelectorAll("li.s-item, li.s-card")];

    // Filter out hidden banner items and promo headers
    const validItems = rawItems.filter(item => {
        const title = item.querySelector(".s-item__title, .s-card__title");
        if (!title) return false;
        const text = title.innerText.toLowerCase();
        return !text.includes("shop on ebay") && text.trim() !== "";
    });

    if (validItems.length === 0) {
        console.warn("ebaybutgood: No valid items found to sort.");
        return;
    }

    // Determine target container dynamically from the first item
    const container = validItems[0].parentElement;
    if (!container) {
        console.warn("ebaybutgood: Could not identify listing container.");
        return;
    }

    // Extract first valid numeric price value
    const prices = validItems.map(item => {
        const priceEl = item.querySelector(".s-item__price, .s-card__price");
        if (!priceEl) return 0;
        const match = priceEl.innerText.match(/\d+(\.\d+)?/);
        return match ? parseFloat(match[0]) : 0;
    });

    const maxPrice = Math.max(...prices) || 1;
    const minPrice = Math.min(...prices) || 0;

    const scoredItems = validItems.map((item, index) => {
        const price = prices[index];
        const conditionEl = item.querySelector(".s-item__subtitle, .s-card__subtitle, .secondary-info");
        const condition = conditionEl ? conditionEl.innerText : "";

        const priceRange = maxPrice - minPrice;
        const priceUtility = priceRange > 0 ? (maxPrice - price) / priceRange : 1;
        const conditionUtility = getConditionUtility(condition);
        const distanceUtility = 0.5;

        return {
            element: item,
            utility: calculateUtility(priceUtility, conditionUtility, distanceUtility, weights)
        };
    });

    // Sort descending by utility score
    scoredItems.sort((a, b) => b.utility - a.utility);

    // Re-append sorted elements back into container
    scoredItems.forEach(item => {
        container.appendChild(item.element);
    });

    console.log(`ebaybutgood: Sorted ${scoredItems.length} items.`);
}