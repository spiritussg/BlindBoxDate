document.addEventListener('DOMContentLoaded', () => {
    const appRoot = document.getElementById('app-root');
    const navButtons = document.querySelectorAll('nav button');
    const aiAssistantSidebar = document.getElementById('ai-assistant-sidebar');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');
    const userProfile = document.querySelector('.user-profile');


    const currentUser = getMockUsers()[0]; // Isabelle

    const views = {
        home: `
            <div class="card">
                <h2>Welcome back, ${currentUser.name}!</h2>
                <p>Here's a quick look at your collection stats:</p>
                <div class="stats-grid">
                    <div class="stat-item"><strong>Total Owned</strong><span>${currentUser.collection.length}</span></div>
                    <div class="stat-item"><strong>Duplicates</strong><span>${currentUser.collection.filter(item => item.owned > 1).length}</span></div>
                </div>
                <button class="btn" data-view="swaps">Find Swap Matches</button>
            </div>
        `,
        collection: `
            <h2>My Collection</h2>
            <div class="card-grid">
                ${currentUser.collection.map(item => `
                    <div class="card item-card">
                        <img src="images/${item.name.replace(/\s/g, '_')}.png" alt="${item.name}">
                        <div class="card-container">
                            <h4><b>${item.name}</b></h4>
                            <p>Series: ${item.series}</p>
                            <span class="tag ${item.owned > 1 ? 'duplicate' : 'owned'}">${item.owned > 1 ? `Duplicate (x${item.owned - 1})` : 'Owned'}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `,
        swaps: `
            <h2>Potential Swap Matches</h2>
            <div id="swap-matches-container"></div>
        `,
        pricing: '<div id="pricing-container"></div>',
    };

    function renderView(viewName) {
        appRoot.innerHTML = views[viewName];
        
        // Update active nav button
        navButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewName);
        });

        if (viewName === 'swaps') {
            renderSwapMatches();
        }
    }

    function renderSwapMatches() {
        const container = document.getElementById('swap-matches-container');
        const matches = findSwapMatches(currentUser, getMockUsers());

        if (matches.length === 0) {
            container.innerHTML = '<div class="card"><p>No potential swaps found right now. Keep collecting!</p></div>';
            return;
        }

        container.innerHTML = matches.map(match => `
            <div class="card swap-card">
                <h4>Swap with ${match.partner.name}</h4>
                <p class="match-reason"><strong>Why this works:</strong> ${match.reason}</p>
                <div class="swap-details">
                    <div class="swap-column">
                        <strong>You Give:</strong>
                        <ul>
                            ${match.userGives.map(item => `<li>${item.name}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="swap-column">
                        <strong>You Get:</strong>
                        <ul>
                            ${match.partnerGives.map(item => `<li>${item.name}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `).join('');
    }

    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const viewName = e.currentTarget.dataset.view;
            renderView(viewName);
        });
    });

    // Event delegation for dynamically added buttons
    appRoot.addEventListener('click', (e) => {
        if (e.target.matches('button[data-view]')) {
            const viewName = e.target.dataset.view;
            renderView(viewName);
        }
    });
    
    // --- AI Assistant --- //
    userProfile.addEventListener('click', () => {
        aiAssistantSidebar.classList.add('open');
    });

    closeSidebarBtn.addEventListener('click', () => {
        aiAssistantSidebar.classList.remove('open');
    });

    // Initial Render
    renderView('home');
});
