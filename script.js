// Game State
let balance = 1000.00;
let inventory = [];
let currentCase = null;
let instaSkip = false;
let stats = {
    totalCasesOpened: 0,
    totalSpent: 0,
    totalEarned: 0,
    bestItem: null
};

// Item Rarities and their probabilities (CS:GO Style)
const rarities = {
    common: { name: 'Consumer Grade', displayName: 'Common', color: '#b0c3d9', probability: 0.7992, multiplier: 0.3 },
    uncommon: { name: 'Industrial Grade', displayName: 'Uncommon', color: '#5e98d9', probability: 0.1598, multiplier: 0.8 },
    rare: { name: 'Mil-Spec', displayName: 'Rare', color: '#4b69ff', probability: 0.032, multiplier: 2.0 },
    mythical: { name: 'Restricted', displayName: 'Mythical', color: '#8847ff', probability: 0.0064, multiplier: 5.0 },
    legendary: { name: 'Classified', displayName: 'Legendary', color: '#d32ce6', probability: 0.0026, multiplier: 10.0 },
    ancient: { name: 'Covert', displayName: 'Ancient', color: '#eb4b4b', probability: 0.0006, multiplier: 20.0 },
    exceedingly_rare: { name: 'Exceedingly Rare', displayName: 'Gold', color: '#ffd700', probability: 0.0003, multiplier: 100.0 },
    contraband: { name: 'Contraband', displayName: 'Orange', color: '#ff8c00', probability: 0.0001, multiplier: 250.0 }
};

// Available Cases (79 total)
const cases = [
    { id: 1, name: 'Weapon Case', icon: '🔫', price: 2.50 },
    { id: 2, name: 'Knife Case', icon: '🔪', price: 5.00 },
    { id: 3, name: 'Elite Case', icon: '💎', price: 10.00 },
    { id: 4, name: 'Dragon Case', icon: '🐉', price: 15.00 },
    { id: 5, name: 'Phoenix Case', icon: '🔥', price: 3.00 },
    { id: 6, name: 'Chroma Case', icon: '🌈', price: 4.50 },
    { id: 7, name: 'Spectrum Case', icon: '✨', price: 6.00 },
    { id: 8, name: 'Gamma Case', icon: '☢️', price: 7.50 },
    { id: 9, name: 'Glove Case', icon: '🧤', price: 12.00 },
    { id: 10, name: 'Horizon Case', icon: '🌅', price: 8.00 },
    { id: 11, name: 'Danger Zone', icon: '⚠️', price: 9.00 },
    { id: 12, name: 'Prisma Case', icon: '🔮', price: 5.50 },
    { id: 13, name: 'CS:GO Case', icon: '📦', price: 2.00 },
    { id: 14, name: 'Breakout Case', icon: '💥', price: 3.50 },
    { id: 15, name: 'Vanguard Case', icon: '🛡️', price: 4.00 },
    { id: 16, name: 'Falchion Case', icon: '⚔️', price: 6.50 },
    { id: 17, name: 'Shadow Case', icon: '🌑', price: 7.00 },
    { id: 18, name: 'Revolver Case', icon: '🔫', price: 3.25 },
    { id: 19, name: 'Wildfire Case', icon: '🔥', price: 5.75 },
    { id: 20, name: 'Clutch Case', icon: '⚡', price: 8.50 },
    { id: 21, name: 'Shattered Web', icon: '🕸️', price: 11.00 },
    { id: 22, name: 'Fracture Case', icon: '💫', price: 9.50 },
    { id: 23, name: 'Snakebite Case', icon: '🐍', price: 10.50 },
    { id: 24, name: 'Operation Case', icon: '🎖️', price: 13.00 },
    { id: 25, name: 'Dreams & Nightmares', icon: '🌙', price: 14.00 },
    { id: 26, name: 'Recoil Case', icon: '🎯', price: 7.25 },
    { id: 27, name: 'Revolution Case', icon: '⭐', price: 16.00 },
    { id: 28, name: 'Kilowatt Case', icon: '⚡', price: 11.50 },
    { id: 29, name: 'Gallery Case', icon: '🖼️', price: 12.50 },
    { id: 30, name: 'Chroma 2 Case', icon: '🎨', price: 4.75 },
    { id: 31, name: 'Chroma 3 Case', icon: '🎭', price: 5.25 },
    { id: 32, name: 'Gamma 2 Case', icon: '☣️', price: 7.75 },
    { id: 33, name: 'Spectrum 2 Case', icon: '🌟', price: 6.25 },
    { id: 34, name: 'Prisma 2 Case', icon: '💠', price: 5.75 },
    { id: 35, name: 'eSports 2013', icon: '🏆', price: 2.25 },
    { id: 36, name: 'eSports 2014', icon: '🥇', price: 2.50 },
    { id: 37, name: 'Huntsman Case', icon: '🗡️', price: 6.75 },
    { id: 38, name: 'Winter Offensive', icon: '❄️', price: 3.75 },
    { id: 39, name: 'CS:GO Case 2', icon: '📦', price: 2.10 },
    { id: 40, name: 'CS:GO Case 3', icon: '📦', price: 2.20 },
    { id: 41, name: 'Operation Bravo', icon: '🎖️', price: 18.00 },
    { id: 42, name: 'Operation Phoenix', icon: '🦅', price: 3.50 },
    { id: 43, name: 'Operation Breakout', icon: '💣', price: 4.25 },
    { id: 44, name: 'Operation Vanguard', icon: '⚔️', price: 4.50 },
    { id: 45, name: 'Operation Wildfire', icon: '🌋', price: 6.00 },
    { id: 46, name: 'Operation Hydra', icon: '🌊', price: 9.75 },
    { id: 47, name: 'Operation Riptide', icon: '🌀', price: 10.25 },
    { id: 48, name: 'Chromatic Scale', icon: '🎵', price: 8.75 },
    { id: 49, name: 'Ancient Collection', icon: '🏛️', price: 13.50 },
    { id: 50, name: 'Anubis Collection', icon: '🐺', price: 14.50 },
    { id: 51, name: 'Norse Collection', icon: '⚒️', price: 11.75 },
    { id: 52, name: 'Aztec Collection', icon: '🗿', price: 12.25 },
    { id: 53, name: 'Mirage Collection', icon: '🏜️', price: 9.25 },
    { id: 54, name: 'Inferno Collection', icon: '🔥', price: 8.25 },
    { id: 55, name: 'Nuke Collection', icon: '☢️', price: 10.75 },
    { id: 56, name: 'Vertigo Collection', icon: '🏢', price: 9.75 },
    { id: 57, name: 'Train Collection', icon: '🚂', price: 8.75 },
    { id: 58, name: 'Cobblestone Case', icon: '🏰', price: 15.50 },
    { id: 59, name: 'Overpass Case', icon: '🌉', price: 7.50 },
    { id: 60, name: 'Cache Collection', icon: '🏭', price: 6.75 },
    { id: 61, name: 'Dust 2 Collection', icon: '🏜️', price: 5.50 },
    { id: 62, name: 'Italy Collection', icon: '🇮🇹', price: 4.25 },
    { id: 63, name: 'Office Collection', icon: '🏢', price: 3.75 },
    { id: 64, name: 'Agency Collection', icon: '🏠', price: 8.25 },
    { id: 65, name: 'Militia Collection', icon: '🏚️', price: 4.50 },
    { id: 66, name: 'Assault Collection', icon: '🏗️', price: 5.25 },
    { id: 67, name: 'Safehouse Case', icon: '🏘️', price: 6.25 },
    { id: 68, name: 'Gods & Monsters', icon: '👹', price: 13.75 },
    { id: 69, name: 'Control Collection', icon: '🎮', price: 11.25 },
    { id: 70, name: 'Ancient Ruins', icon: '🗿', price: 12.75 },
    { id: 71, name: 'Cyber Attack', icon: '💻', price: 10.00 },
    { id: 72, name: 'Neon Rider', icon: '🏍️', price: 9.50 },
    { id: 73, name: 'Street Art', icon: '🎨', price: 7.75 },
    { id: 74, name: 'Graffiti Box', icon: '🖌️', price: 6.50 },
    { id: 75, name: 'Sticker Capsule', icon: '🎪', price: 3.00 },
    { id: 76, name: 'Souvenir Package', icon: '🎁', price: 17.50 },
    { id: 77, name: 'Championship Case', icon: '🏅', price: 16.50 },
    { id: 78, name: 'Legacy Case', icon: '👑', price: 19.00 },
    { id: 79, name: 'Ultimate Case', icon: '💫', price: 25.00 }
];

// Weapon/Item pools
const itemPools = {
    weapons: ['AK-47', 'M4A4', 'M4A1-S', 'AWP', 'Desert Eagle', 'USP-S', 'Glock-18', 'P90', 'MP7', 'MAC-10', 'UMP-45', 'Galil AR', 'FAMAS', 'SG 553', 'AUG'],
    skins: ['Asiimov', 'Dragon Lore', 'Fade', 'Doppler', 'Tiger Tooth', 'Crimson Web', 'Hyper Beast', 'Neo-Noir', 'Redline', 'Vulcan', 'Howl', 'Fire Serpent', 'Medusa', 'Gungnir'],
    knives: ['Karambit', 'Butterfly Knife', 'Bayonet', 'M9 Bayonet', 'Flip Knife', 'Gut Knife', 'Huntsman Knife', 'Bowie Knife', 'Falchion Knife', 'Shadow Daggers'],
    gloves: ['Sport Gloves', 'Driver Gloves', 'Hand Wraps', 'Moto Gloves', 'Specialist Gloves', 'Hydra Gloves'],
    icons: ['⚔️', '🗡️', '🔫', '💣', '🎯', '⭐', '💥', '🔥', '⚡', '💫', '✨', '🌟']
};

// Initialize the game
function init() {
    renderCases();
    updateBalance();
    updateStats();
    setupEventListeners();
}

// Render available cases
function renderCases(filteredCases = null) {
    const casesGrid = document.getElementById('casesGrid');
    const casesToRender = filteredCases || cases;

    casesGrid.innerHTML = casesToRender.map(caseItem => `
        <div class="case-card" onclick="openCase(${caseItem.id})">
            <div class="case-image">${caseItem.icon}</div>
            <div class="case-name">${caseItem.name}</div>
            <div class="case-price">$${caseItem.price.toFixed(2)}</div>
        </div>
    `).join('');
}

// Filter and sort cases
function filterAndSortCases() {
    const sortValue = document.getElementById('sortCases').value;
    const filterValue = document.getElementById('filterPrice').value;

    let filteredCases = [...cases];

    // Apply price filter
    if (filterValue !== 'all') {
        if (filterValue === '0-5') {
            filteredCases = filteredCases.filter(c => c.price < 5);
        } else if (filterValue === '5-10') {
            filteredCases = filteredCases.filter(c => c.price >= 5 && c.price < 10);
        } else if (filterValue === '10-15') {
            filteredCases = filteredCases.filter(c => c.price >= 10 && c.price < 15);
        } else if (filterValue === '15-20') {
            filteredCases = filteredCases.filter(c => c.price >= 15 && c.price < 20);
        } else if (filterValue === '20+') {
            filteredCases = filteredCases.filter(c => c.price >= 20);
        }
    }

    // Apply sorting
    if (sortValue === 'price-low') {
        filteredCases.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        filteredCases.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name') {
        filteredCases.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        filteredCases.sort((a, b) => a.id - b.id);
    }

    renderCases(filteredCases);
}

// Update balance display
function updateBalance() {
    document.getElementById('balance').textContent = balance.toFixed(2);
}

// Update stats display
function updateStats() {
    document.getElementById('totalCases').textContent = stats.totalCasesOpened;
    document.getElementById('totalSpent').textContent = stats.totalSpent.toFixed(2);
    document.getElementById('totalEarned').textContent = stats.totalEarned.toFixed(2);
    const profit = stats.totalEarned - stats.totalSpent;
    const profitElement = document.getElementById('profit');
    profitElement.textContent = profit.toFixed(2);
    profitElement.className = profit >= 0 ? 'stat-value positive' : 'stat-value negative';

    if (stats.bestItem) {
        document.getElementById('bestItem').innerHTML = `
            <span style="color: ${rarities[stats.bestItem.rarity].color}">${stats.bestItem.name}</span>
            <span style="color: var(--gold)">($${stats.bestItem.value.toFixed(2)})</span>
        `;
    } else {
        document.getElementById('bestItem').textContent = 'None yet';
    }
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', closeModal);
    document.getElementById('openAgainBtn').addEventListener('click', () => {
        if (currentCase) {
            openCase(currentCase.id);
        }
    });
    document.getElementById('showChances').addEventListener('click', showChancesModal);
    document.getElementById('closeChancesModal').addEventListener('click', closeChancesModal);
    document.getElementById('chancesOverlay').addEventListener('click', closeChancesModal);
    document.getElementById('sortCases').addEventListener('change', filterAndSortCases);
    document.getElementById('filterPrice').addEventListener('change', filterAndSortCases);
    document.getElementById('instaSkipToggle').addEventListener('change', toggleInstaSkip);
}

// Toggle instant skip
function toggleInstaSkip() {
    instaSkip = document.getElementById('instaSkipToggle').checked;
    const label = document.querySelector('.toggle-label');
    if (instaSkip) {
        label.classList.add('active');
    } else {
        label.classList.remove('active');
    }
}

// Generate random item based on rarity probabilities
function generateRandomItem(casePrice) {
    const rand = Math.random();
    let cumulativeProbability = 0;
    let selectedRarity = 'common';

    for (const [rarity, data] of Object.entries(rarities)) {
        cumulativeProbability += data.probability;
        if (rand <= cumulativeProbability) {
            selectedRarity = rarity;
            break;
        }
    }

    const rarityData = rarities[selectedRarity];
    const weapon = itemPools.weapons[Math.floor(Math.random() * itemPools.weapons.length)];
    const skin = itemPools.skins[Math.floor(Math.random() * itemPools.skins.length)];
    const icon = itemPools.icons[Math.floor(Math.random() * itemPools.icons.length)];

    let itemName;

    // Contraband - Always M4A4 Howl
    if (selectedRarity === 'contraband') {
        itemName = 'M4A4 | Howl';
    }
    // Exceedingly Rare - Knives and Gloves
    else if (selectedRarity === 'exceedingly_rare') {
        if (Math.random() > 0.5) {
            const knife = itemPools.knives[Math.floor(Math.random() * itemPools.knives.length)];
            itemName = `★ ${knife} | ${skin}`;
        } else {
            const glove = itemPools.gloves[Math.floor(Math.random() * itemPools.gloves.length)];
            itemName = `★ ${glove} | ${skin}`;
        }
    }
    // Ancient/Legendary - Might be special items
    else if ((selectedRarity === 'ancient' || selectedRarity === 'legendary') && Math.random() > 0.7) {
        const knife = itemPools.knives[Math.floor(Math.random() * itemPools.knives.length)];
        itemName = `${knife} | ${skin}`;
    }
    // Regular weapons
    else {
        itemName = `${weapon} | ${skin}`;
    }

    const value = (casePrice * rarityData.multiplier * (0.8 + Math.random() * 0.4)).toFixed(2);

    return {
        name: itemName,
        rarity: selectedRarity,
        rarityName: rarityData.name,
        color: rarityData.color,
        value: parseFloat(value),
        icon: icon
    };
}

// Generate reel items for animation
function generateReelItems(winningItem, count = 50) {
    const items = [];
    const winningIndex = Math.floor(count * 0.75); // Place winning item near the end

    for (let i = 0; i < count; i++) {
        if (i === winningIndex) {
            items.push(winningItem);
        } else {
            items.push(generateRandomItem(currentCase.price));
        }
    }

    return { items, winningIndex };
}

// Open a case
function openCase(caseId) {
    currentCase = cases.find(c => c.id === caseId);

    if (balance < currentCase.price) {
        alert('Insufficient balance!');
        return;
    }

    // Deduct price and update stats
    balance -= currentCase.price;
    stats.totalCasesOpened++;
    stats.totalSpent += currentCase.price;
    updateBalance();
    updateStats();

    // Generate winning item
    const winningItem = generateRandomItem(currentCase.price);

    // If instant skip is enabled, skip animation
    if (instaSkip) {
        openCaseInstant(winningItem);
        return;
    }

    const { items, winningIndex } = generateReelItems(winningItem);

    // Show modal
    const modal = document.getElementById('caseOpeningModal');
    modal.classList.add('active');

    // Show reel container and hide result
    const reelContainer = document.querySelector('.reel-container');
    reelContainer.style.display = 'block';
    document.getElementById('resultContainer').classList.remove('active');
    document.getElementById('openAgainBtn').classList.remove('active');
    document.getElementById('casePrice').textContent = currentCase.price.toFixed(2);

    // Render reel
    const reel = document.getElementById('reel');
    reel.innerHTML = items.map(item => `
        <div class="reel-item rarity-${item.rarity}">
            <span class="reel-item-icon">${item.icon}</span>
            <span class="reel-item-name">${item.name}</span>
        </div>
    `).join('');

    // Force reflow to reset animation
    reel.style.transition = 'none';
    reel.style.left = '50%';
    void reel.offsetWidth; // Force reflow

    // Start animation after a brief delay
    setTimeout(() => {
        const itemWidth = 200; // 180px width + 20px margin
        const targetPosition = -(winningIndex * itemWidth) + (window.innerWidth / 2) - (itemWidth / 2);

        reel.style.transition = 'left 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
        reel.style.left = targetPosition + 'px';

        // Show result after animation
        setTimeout(() => {
            showResult(winningItem);
        }, 4200);
    }, 100);
}

// Open case instantly (skip animation)
function openCaseInstant(winningItem) {
    // Show modal
    const modal = document.getElementById('caseOpeningModal');
    modal.classList.add('active');

    // Hide reel container
    const reelContainer = document.querySelector('.reel-container');
    reelContainer.style.display = 'none';

    // Update case price display
    document.getElementById('casePrice').textContent = currentCase.price.toFixed(2);

    // Show result immediately
    showResult(winningItem);
}

// Show the result
function showResult(item) {
    // Add to inventory
    inventory.push(item);

    // Update stats
    stats.totalEarned += item.value;
    if (!stats.bestItem || item.value > stats.bestItem.value) {
        stats.bestItem = item;
    }
    updateStats();

    // Hide reel container
    document.querySelector('.reel-container').style.display = 'none';

    // Show result
    const resultContainer = document.getElementById('resultContainer');
    const resultItem = document.getElementById('resultItem');

    resultItem.className = `result-item rarity-${item.rarity}`;
    resultItem.innerHTML = `
        <span class="result-item-icon">${item.icon}</span>
        <div class="result-item-name">${item.name}</div>
        <div class="result-item-rarity">${item.rarityName}</div>
        <div class="result-item-value">$${item.value.toFixed(2)}</div>
    `;

    const resultGlow = resultContainer.querySelector('.result-glow');
    resultGlow.className = `result-glow glow-${item.rarity}`;

    resultContainer.classList.add('active');
    document.getElementById('openAgainBtn').classList.add('active');

    // Update inventory display
    renderInventory();

    // Play celebration for rare items
    if (['mythical', 'legendary', 'ancient', 'exceedingly_rare', 'contraband'].includes(item.rarity)) {
        celebrateRareItem();
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('caseOpeningModal');
    modal.classList.remove('active');
    
    // Reset reel container display
    setTimeout(() => {
        document.querySelector('.reel-container').style.display = 'block';
    }, 300);
}

// Render inventory
function renderInventory() {
    const inventoryGrid = document.getElementById('inventoryGrid');

    if (inventory.length === 0) {
        inventoryGrid.innerHTML = `
            <div class="empty-inventory">
                <span class="empty-icon">📦</span>
                <p>No items yet. Open a case to get started!</p>
            </div>
        `;
        return;
    }

    inventoryGrid.innerHTML = inventory.slice().reverse().map((item, index) => {
        const actualIndex = inventory.length - 1 - index;
        return `
            <div class="inventory-item rarity-${item.rarity}">
                <span class="inventory-item-icon">${item.icon}</span>
                <div class="inventory-item-name">${item.name}</div>
                <div class="inventory-item-value">$${item.value.toFixed(2)}</div>
                <button class="sell-btn" onclick="sellItem(${actualIndex})">Sell</button>
            </div>
        `;
    }).join('');
}

// Sell an item from inventory
function sellItem(index) {
    const item = inventory[index];
    balance += item.value;
    inventory.splice(index, 1);
    updateBalance();
    renderInventory();
}

// Celebrate rare items with visual effects
function celebrateRareItem() {
    // Create confetti effect
    const colors = ['#ffd700', '#ff69b4', '#00ff00', '#00bfff', '#ff1493'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createConfetti(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 30);
    }
}

// Create confetti particle
function createConfetti(color) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '10000';
    confetti.style.boxShadow = `0 0 10px ${color}`;
    
    document.body.appendChild(confetti);
    
    const duration = 2000 + Math.random() * 1000;
    const startTime = Date.now();
    const startX = parseFloat(confetti.style.left);
    const drift = (Math.random() - 0.5) * 200;
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;
        
        if (progress < 1) {
            confetti.style.top = (progress * window.innerHeight) + 'px';
            confetti.style.left = (startX + drift * progress) + 'px';
            confetti.style.opacity = 1 - progress;
            requestAnimationFrame(animate);
        } else {
            confetti.remove();
        }
    }
    
    animate();
}

// Show chances modal
function showChancesModal() {
    const modal = document.getElementById('chancesModal');
    modal.classList.add('active');
}

// Close chances modal
function closeChancesModal() {
    const modal = document.getElementById('chancesModal');
    modal.classList.remove('active');
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

