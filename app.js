const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const sortSelect = document.getElementById("sortSelect");
const errorMessage = document.getElementById("errorMessage");
const ratesContainer = document.getElementById("ratesContainer");

let allRates = [];
async function fetchRates() {
    try {
        errorMessage.textContent = "";
        const response = await fetch(`https://exchangerate-api.com{API_KEY}/latest/USD`);
        if (!response.ok) {
            throw new Error("Error connecting to the API. Check your API key");
        }
        const data = await response.json();
        if (data.result === "error") {
            throw new Error("Invalid API key/ Quota exceeded.");
        }
        allRates = Object.entries(data.conversion_rates).map(([code, rate]) => ({
            code,
            rate
        }));
        renderRates();
    } catch (err) {
        errorMessage.textContent = "Unable to load rates" + err.message;
    }
}
function renderRates() {
    let filtered = [...allRates];
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm !== "") {
        filtered = filtered.filter(item => item.code.toLowerCase().includes(searchTerm));
    }
    const filterValue = filterSelect.value;
    if (filterValue === "strong") {
        filtered = filtered.filter(item => item.rate < 1);
    } else if (filterValue === "weak") {
        filtered = filtered.filter(item => item.rate > 100);
    }
    const sortValue = sortSelect.value;
    filtered.sort((a, b) => {
        if (sortValue === "az") {
            return a.code.localeCompare(b.code);
        } else if (sortValue === "asc") {
            return a.rate - b.rate;
        } else if (sortValue === "desc") {
            return b.rate - a.rate;
        }
    });
    ratesContainer.innerHTML = "";
    if (filtered.length === 0) {
        ratesContainer.innerHTML = "<p> No rates found.</p>";
        return;
    }
    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${item.code}</h3>
            <p>${item.rate.toFixed(2)}</p>
        `;
        ratesContainer.appendChild(card);
    });
}
searchInput.addEventListener("input", renderRates);
filterSelect.addEventListener("change", renderRates);
sortSelect.addEventListener("change", renderRates);
fetchRates();