import { pricingPlans } from "./mock-data.js";

function renderPricingPlans() {
    const pricingContainer = document.getElementById("pricing");
    const plansHTML = pricingPlans.map(plan => `
        <div class="pricing-plan ${plan.highlight ? 'highlight' : ''}">
            <h2>${plan.name}</h2>
            <p class="price">${plan.price}</p>
            <p class="desc">${plan.desc}</p>
            <ul>
                ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <button>${plan.cta}</button>
        </div>
    `).join('');
    pricingContainer.innerHTML = `<div class="pricing-grid">${plansHTML}</div>`;
}

renderPricingPlans();
