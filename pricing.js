const pricingData = [
    {
      name: "Starter Boost",
      price: "$49/mo",
      desc: "For small advertisers testing visibility",
      features: [
        "1 featured listing slot",
        "Basic audience targeting",
        "Weekly performance report",
        "Email support",
      ],
      cta: "Start Starter",
    },
    {
      name: "Growth Package",
      price: "$149/mo",
      desc: "For brands scaling reach and conversions",
      features: [
        "5 featured slots",
        "Advanced targeting (interest + behavior)",
        "Daily analytics dashboard",
        "A/B testing for ads",
        "Priority support",
      ],
      cta: "Start Growth",
      highlight: true,
    },
    {
      name: "Elite Reach",
      price: "$399/mo",
      desc: "For high-volume advertisers and campaigns",
      features: [
        "Unlimited featured placements",
        "Premium homepage exposure",
        "Real-time analytics",
        "Dedicated account manager",
        "Custom audience segmentation",
      ],
      cta: "Go Elite",
    },
];

function renderPricing() {
    const container = document.getElementById('pricing-container');
    if (!container) return;

    container.innerHTML = `
        <div class="pricing-grid">
            ${pricingData.map(plan => `
                <div class="pricing-card ${plan.highlight ? 'highlight' : ''}">
                    <h3>${plan.name}</h3>
                    <p class="price">${plan.price}</p>
                    <p class="desc">${plan.desc}</p>
                    <ul>
                        ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                    <button class="btn">${plan.cta}</button>
                </div>
            `).join('')}
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
  // We need to make sure this is called when the pricing view is shown.
  // A simple way is to check the hash or have the main app.js call this.
  if (document.location.hash === '#pricing') {
      renderPricing();
  }
  const pricingButton = document.querySelector('button[data-view="pricing"]');
  if (pricingButton) {
      pricingButton.addEventListener('click', renderPricing);
  }
});
