import { users, series } from './mock-data.js';
import { findSwapMatches } from './matching-engine.js';

document.addEventListener('DOMContentLoaded', () => {
    // --- UI Elements ---
    const navButtons = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const aiAssistantToggle = document.getElementById('ai-assistant-toggle');
    const aiAssistantSidebar = document.getElementById('ai-assistant-sidebar');
    const aiAssistantClose = document.getElementById('ai-assistant-close');

    // --- Event Listeners ---
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const viewId = button.dataset.view;
            
            // Update nav state
            navButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-white', 'border-black', 'border-t-2', 'border-x-2', '-mb-px');
                btn.classList.add('text-gray-500');
            });
            button.classList.add('active', 'bg-white', 'border-black', 'border-t-2', 'border-x-2', '-mb-px');
            button.classList.remove('text-gray-500');

            // Update view visibility
            views.forEach(view => {
                if (view.id === viewId) {
                    view.classList.remove('hidden');
                } else {
                    view.classList.add('hidden');
                }
            });
        });
    });

    aiAssistantToggle.addEventListener('click', () => {
        aiAssistantSidebar.classList.add('open');
    });

    aiAssistantClose.addEventListener('click', () => {
        aiAssistantSidebar.classList.remove('open');
    });

    // --- Initial Render ---
    renderDashboard();
    renderCollectionView();
    renderMissingItems();
    renderSwapMatches();
    renderCollectorProfiles();
    renderAIPlaceholder();

    // Set the first nav item as active
    navButtons[0].click();
});

// --- RENDER FUNCTIONS ---

function renderDashboard() {
    const currentUser = users[0];
    const dashboardView = document.getElementById('dashboard');
    const totalOwned = currentUser.collection.reduce((sum, item) => sum + item.owned, 0);
    const totalDuplicates = currentUser.collection.reduce((sum, item) => sum + item.duplicate, 0);
    const missingCount = Object.values(series).flat().length - new Set(currentUser.collection.map(i => i.name)).size;
    const swapOpportunities = findSwapMatches(currentUser, users.slice(1)).length;

    dashboardView.innerHTML = `
        <div class="mb-6">
            <h2 class="text-3xl font-bold">Welcome, ${currentUser.name}!</h2>
            <p class="text-gray-600">Here’s a summary of your collection.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="card neubrutal-shadow">
                <h3 class="text-lg font-bold mb-2">Total Owned</h3>
                <p class="text-5xl font-black">${totalOwned}</p>
            </div>
            <div class="card neubrutal-shadow">
                <h3 class="text-lg font-bold mb-2">Duplicates</h3>
                <p class="text-5xl font-black">${totalDuplicates}</p>
            </div>
            <div class="card neubrutal-shadow">
                <h3 class="text-lg font-bold mb-2">Missing</h3>
                <p class="text-5xl font-black">${missingCount}</p>
            </div>
            <div class="card neubrutal-shadow">
                <h3 class="text-lg font-bold mb-2">Swap Opportunities</h3>
                <p class="text-5xl font-black">${swapOpportunities}</p>
            </div>
        </div>
        <div class="mt-8">
             <button class="w-full bg-brand-yellow text-black text-xl font-bold py-4 rounded-xl border-3 border-black neubrutal-shadow active:translate-y-1 active:translate-x-1 transition-all">
                Find Swap Matches
            </button>
        </div>
    `;
}

function renderCollectionView() {
    const currentUser = users[0];
    const collectionView = document.getElementById('collection');
    collectionView.innerHTML = `
        <h2 class="text-3xl font-bold mb-6">My Collection</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            ${currentUser.collection.map(item => `
                <div class="card neubrutal-shadow text-center">
                    <h4 class="font-bold text-lg">${item.name}</h4>
                    <p class="text-sm text-gray-500 mb-3">${item.series}</p>
                    <div>
                         <span class="tag owned">Owned: ${item.owned}</span>
                         ${item.duplicate > 0 ? `<span class="tag duplicate">Dupes: ${item.duplicate}</span>` : ''}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderMissingItems() {
    const currentUser = users[0];
    const missingItemsView = document.getElementById('missing');
    let missingHtml = '<h2 class="text-3xl font-bold mb-6">Missing Items</h2>';

    for (const seriesName in series) {
        const ownedInSeries = currentUser.collection.filter(i => i.series === seriesName).map(i => i.name);
        const missingInSeries = series[seriesName].filter(i => !ownedInSeries.includes(i.name));

        if (missingInSeries.length > 0) {
            missingHtml += `
                <div class="card neubrutal-shadow mb-6">
                    <h3 class="font-bold text-xl mb-3">Missing from ${seriesName}</h3>
                    <div class="flex flex-wrap gap-2">
                        ${missingInSeries.map(i => `<span class="tag missing">${i.name} (${i.rarity})</span>`).join('')}
                    </div>
                </div>`;
        }
    }
    missingItemsView.innerHTML = missingHtml;
}

function renderSwapMatches() {
    const currentUser = users[0];
    const matches = findSwapMatches(currentUser, users.slice(1));
    const swapsView = document.getElementById('swaps');
    let swapsHtml = '<h2 class="text-3xl font-bold mb-6">Potential Swaps</h2>';

    if (matches.length === 0) {
        swapsHtml += '<p class="text-gray-600">No potential swaps found right now. Check back later!</p>';
    } else {
        swapsHtml += '<div class="space-y-6">';
        matches.forEach(match => {
            swapsHtml += `
                <div class="card neubrutal-shadow">
                    <h3 class="font-bold text-xl">Match with ${match.user.name}</h3>
                    <p class="font-bold mt-3 mb-2">Why this match works:</p>
                    <ul class="list-disc pl-5 space-y-1">
                        ${match.theyWant.map(item => `<li>They have a duplicate <strong>${item.name}</strong> you want.</li>`).join('')}
                        ${match.iWant.map(item => `<li>You have a duplicate <strong>${item.name}</strong> they want.</li>`).join('')}
                    </ul>
                     <button class="mt-4 w-full bg-brand-pink text-black font-bold py-2 px-4 rounded-lg border-2 border-black neubrutal-shadow active:translate-y-px active:translate-x-px transition-all">Initiate Swap</button>
                </div>
            `;
        });
        swapsHtml += '</div>';
    }
    swapsView.innerHTML = swapsHtml;
}

function renderCollectorProfiles() {
    const profilesView = document.getElementById('profiles');
    profilesView.innerHTML = `
        <h2 class="text-3xl font-bold mb-6">Collector Profiles</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${users.map(user => `
                <div class="card neubrutal-shadow">
                    <h3 class="font-bold text-xl">${user.name}</h3>
                    <p class="text-gray-600">View Profile</p>
                </div>
            `).join('')}
        </div>
    `;
}

function renderAIPlaceholder() {
    const aiBody = document.getElementById('ai-assistant-body');
    aiBody.innerHTML = `
        <div class="space-y-4">
            <div class="p-3 bg-gray-100 rounded-lg">
                <p>Welcome! How can I help you find the perfect swap?</p>
            </div>
            <div class="flex flex-col items-start space-y-2">
                <button class="bg-white border-2 border-black rounded-lg px-3 py-1 text-sm font-bold neubrutal-shadow active:translate-y-px active:translate-x-px">Who should I swap with?</button>
                <button class="bg-white border-2 border-black rounded-lg px-3 py-1 text-sm font-bold neubrutal-shadow active:translate-y-px active:translate-x-px">What am I missing from Sweet Bean Galaxy Series?</button>
                 <button class="bg-white border-2 border-black rounded-lg px-3 py-1 text-sm font-bold neubrutal-shadow active:translate-y-px active:translate-x-px">Show my best trade options.</button>
            </div>
        </div>
    `;
}
