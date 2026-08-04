const ebayUI = document.getElementById("ebay-ui");
const notEbay = document.getElementById("not-ebay");

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = tabs[0].url || "";

    if (url.includes("ebay.com")) {
        ebayUI.style.display = "block";
        notEbay.style.display = "none";
    } else {
        ebayUI.style.display = "none";
        notEbay.style.display = "block";
    }
});
const price = document.getElementById("price");
const priceResult = document.getElementById("priceResult");

price.addEventListener("input", () => {
    priceResult.textContent = price.value;
});

const condition = document.getElementById("condition");
const conditionResult = document.getElementById("conditionResult");

condition.addEventListener("input", () => {
    conditionResult.textContent = condition.value});

const distance = document.getElementById("distance");
const distanceResult = document.getElementById("distanceResult");

distance.addEventListener("input", () => {
    distanceResult.textContent = distance.value;});