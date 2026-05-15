document.addEventListener('DOMContentLoaded', () => {
    const appRoot = document.getElementById('app-root');
    const navButtons = document.querySelectorAll('.nav-btn');
    const userAvatar = document.getElementById('user-avatar');
    const userName = document.getElementById('user-name');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');
    const userProfile = document.querySelector('.user-profile');
    const aiSidebar = document.getElementById('ai-sidebar');

    let currentUser = getMockUsers()[0]; // Default to Isabelle

    const views = {
        home: () => `
            <div class="hero-section">
                <div class="hero-content">
                    <h1 class="hero-title">Discover, Trade, Complete.</h1>
                    <p class="hero-subtitle">Your ultimate destination for swapping blind box treasures and completing your favorite series.</p>
                    <button class="btn btn-large hero-cta" data-view="collection">Explore Collection</button>
                </div>
                <div class="hero-image">
                    <img src="images/hero-image.png" alt="A collection of blind box figures">
                </div>
            </div>
        `,
        collection: () => `
            <h2>My Collection</h2>
            <div class="card-grid">
                ${currentUser.collection.map(item => `
                    <div class="card item-card">
                         <div class="item-card-image-container">
                            <img src="images/${item.name.replace(/ /g, '_')}.png" alt="${item.name}" class="item-image">
                         </div>
                        <h4>${item.name}</h4>
                        <p>Series: ${item.series}</p>
                        <span class="tag ${item.owned > 1 ? 'duplicate' : 'owned'}">
                            ${item.owned > 1 ? `Duplicate (x${item.owned - 1})` : 'Owned'}
                        </span>
                    </div>
                `).join('')}
            </div>
        `,
        missing: () => {
            const missingItems = findMissingItems(currentUser, getMockSeries());
            return `
                <h2>Missing Treasures</h2>
                <p>A list of figures you're looking for to complete your collections.</p>
                <div class="card-grid">
                    ${missingItems.map(item => `
                        <div class="card item-card missing">
                             <div class="item-card-image-container">
                                <img src="images/${item.name.replace(/ /g, '_')}.png" alt="${item.name}" class="item-image">
                             </div>
                            <h4>${item.name}</h4>
                            <p>Series: ${item.series}</p>
                            <button class="btn btn-small">Add to Wishlist</button>
                        </div>
                    `).join('')}
                </div>
            `;
        },
        matches: () => {
            const matches = findSwapMatches(currentUser, getMockUsers());
            let content;
            if (matches.length === 0) {
                content = '<div class="card"><p>No potential swaps found right now. Keep collecting!</p></div>';
            } else {
                content = matches.map(match => `
                    <div class="card swap-card">
                        <div class="swap-header">
                            <img src="${match.partner.avatar}" alt="${match.partner.name}" class="avatar">
                            <h4>Swap with ${match.partner.name}</h4>
                        </div>
                        <p class="match-reason">${match.reason}</p>
                        <div class="swap-details">
                            <div class="swap-column">
                                <strong>You Give:</strong>
                                <ul>
                                    ${match.userGives.map(item => `<li><img src="images/${item.name.replace(/ /g, '_')}.png" class="swap-item-img"> ${item.name}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="swap-column">
                                <strong>You Get:</strong>
                                <ul>
                                    ${match.partnerGives.map(item => `<li><img src="images/${item.name.replace(/ /g, '_')}.png" class="swap-item-img"> ${item.name}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                        <button class="btn">Propose Swap</button>
                    </div>
                `).join('');
            }
            return `<h2>Potential Swap Matches</h2><div class="swap-matches-container">${content}</div>`;
        },
        pricing: () => {
            // This view is rendered by pricing.js, so we just provide the container.
            return '<div id="pricing-container"></div>';
        }
    };

    function renderView(viewName) {
        if (views[viewName]) {
            appRoot.innerHTML = views[viewName]();
            
            // Special handling for pricing page render
            if (viewName === 'pricing') {
                renderPricing();
            }

            // Update active nav button
            navButtons.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.view === viewName);
            });
        } 
    }

    // Event listeners
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const viewName = e.currentTarget.dataset.view;
            renderView(viewName);
        });
    });

    appRoot.addEventListener('click', (e) => {
        if (e.target.matches('button[data-view]')) {
            const viewName = e.target.dataset.view;
            renderView(viewName);
        }
    });

    userProfile.addEventListener('click', () => {
        aiSidebar.classList.toggle('open');
    });

    closeSidebarBtn.addEventListener('click', () => {
        aiSidebar.classList.remove('open');
    });


    // Initial Render
    renderView('home');
});
