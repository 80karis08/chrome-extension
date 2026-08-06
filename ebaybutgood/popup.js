const button = document.getElementById("filter");
const price = document.getElementById("price");
const priceResult = document.getElementById("priceResult");

price.addEventListener("input", () => {
    priceResult.textContent = price.value;
});

const condition = document.getElementById("condition");
const conditionResult = document.getElementById("conditionResult");

condition.addEventListener("input", () => {
    conditionResult.textContent = condition.value;
});

const distance = document.getElementById("distance");
const distanceResult = document.getElementById("distanceResult");

distance.addEventListener("input", () => {
    distanceResult.textContent = distance.value;
});

button.addEventListener("click", () => {
    const weights = {
        price: Number(document.getElementById("price").value),
        condition: Number(document.getElementById("condition").value),
        distance: Number(document.getElementById("distance").value)
    };

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs[0]) return;

        chrome.tabs.sendMessage(
            tabs[0].id,
            { action: "sortListings", weights: weights },
            (response) => {
                if (chrome.runtime.lastError) {
                    console.warn("Please refresh the eBay tab to inject the filter script.");
                }
            }
        );
    });
});