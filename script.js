// Game State
let balance = 1000.00;
let inventory = [];
let currentCase = null;
let instaSkip = false;
let luckyMode = false;
let luckyModeTimeout = null;
let stats = {
    totalCasesOpened: 0,
    totalSpent: 0,
    totalEarned: 0,
    bestItem: null
};

// Item Rarities and their probabilities (CS:GO Style - Rebalanced for better economy)
const rarities = {
    common: { name: 'Consumer Grade', displayName: 'Common', color: '#b0c3d9', probability: 0.55, multiplier: 0.8 },
    uncommon: { name: 'Industrial Grade', displayName: 'Uncommon', color: '#5e98d9', probability: 0.25, multiplier: 1.5 },
    rare: { name: 'Mil-Spec', displayName: 'Rare', color: '#4b69ff', probability: 0.12, multiplier: 3.5 },
    mythical: { name: 'Restricted', displayName: 'Mythical', color: '#8847ff', probability: 0.05, multiplier: 8.0 },
    legendary: { name: 'Classified', displayName: 'Legendary', color: '#d32ce6', probability: 0.02, multiplier: 18.0 },
    ancient: { name: 'Covert', displayName: 'Ancient', color: '#eb4b4b', probability: 0.008, multiplier: 45.0 },
    exceedingly_rare: { name: 'Exceedingly Rare', displayName: 'Gold', color: '#ffd700', probability: 0.002, multiplier: 200.0 },
    contraband: { name: 'Contraband', displayName: 'Orange', color: '#ff8c00', probability: 0.0005, multiplier: 500.0 }
};

// Available Cases (79 total) - Rebalanced Pricing
const cases = [
    { id: 1, name: 'Weapon Case', icon: '🔫', price: 1.50 },
    { id: 2, name: 'Knife Case', icon: '🔪', price: 3.00 },
    { id: 3, name: 'Elite Case', icon: '💎', price: 5.00 },
    { id: 4, name: 'Dragon Case', icon: '🐉', price: 7.50 },
    { id: 5, name: 'Phoenix Case', icon: '🔥', price: 1.75 },
    { id: 6, name: 'Chroma Case', icon: '🌈', price: 2.50 },
    { id: 7, name: 'Spectrum Case', icon: '✨', price: 3.50 },
    { id: 8, name: 'Gamma Case', icon: '☢️', price: 4.00 },
    { id: 9, name: 'Glove Case', icon: '🧤', price: 6.00 },
    { id: 10, name: 'Horizon Case', icon: '🌅', price: 4.50 },
    { id: 11, name: 'Danger Zone', icon: '⚠️', price: 5.00 },
    { id: 12, name: 'Prisma Case', icon: '🔮', price: 3.00 },
    { id: 13, name: 'CS:GO Case', icon: '📦', price: 1.00 },
    { id: 14, name: 'Breakout Case', icon: '💥', price: 2.00 },
    { id: 15, name: 'Vanguard Case', icon: '🛡️', price: 2.25 },
    { id: 16, name: 'Falchion Case', icon: '⚔️', price: 3.50 },
    { id: 17, name: 'Shadow Case', icon: '🌑', price: 3.75 },
    { id: 18, name: 'Revolver Case', icon: '🔫', price: 1.75 },
    { id: 19, name: 'Wildfire Case', icon: '🔥', price: 3.25 },
    { id: 20, name: 'Clutch Case', icon: '⚡', price: 4.50 },
    { id: 21, name: 'Shattered Web', icon: '🕸️', price: 5.50 },
    { id: 22, name: 'Fracture Case', icon: '💫', price: 5.00 },
    { id: 23, name: 'Snakebite Case', icon: '🐍', price: 5.25 },
    { id: 24, name: 'Operation Case', icon: '🎖️', price: 6.50 },
    { id: 25, name: 'Dreams & Nightmares', icon: '🌙', price: 7.00 },
    { id: 26, name: 'Recoil Case', icon: '🎯', price: 4.00 },
    { id: 27, name: 'Revolution Case', icon: '⭐', price: 8.00 },
    { id: 28, name: 'Kilowatt Case', icon: '⚡', price: 6.00 },
    { id: 29, name: 'Gallery Case', icon: '🖼️', price: 6.25 },
    { id: 30, name: 'Chroma 2 Case', icon: '🎨', price: 2.75 },
    { id: 31, name: 'Chroma 3 Case', icon: '🎭', price: 3.00 },
    { id: 32, name: 'Gamma 2 Case', icon: '☣️', price: 4.25 },
    { id: 33, name: 'Spectrum 2 Case', icon: '🌟', price: 3.75 },
    { id: 34, name: 'Prisma 2 Case', icon: '💠', price: 3.25 },
    { id: 35, name: 'eSports 2013', icon: '🏆', price: 1.25 },
    { id: 36, name: 'eSports 2014', icon: '🥇', price: 1.50 },
    { id: 37, name: 'Huntsman Case', icon: '🗡️', price: 3.75 },
    { id: 38, name: 'Winter Offensive', icon: '❄️', price: 2.00 },
    { id: 39, name: 'CS:GO Case 2', icon: '📦', price: 1.10 },
    { id: 40, name: 'CS:GO Case 3', icon: '📦', price: 1.20 },
    { id: 41, name: 'Operation Bravo', icon: '🎖️', price: 9.00 },
    { id: 42, name: 'Operation Phoenix', icon: '🦅', price: 2.00 },
    { id: 43, name: 'Operation Breakout', icon: '💣', price: 2.50 },
    { id: 44, name: 'Operation Vanguard', icon: '⚔️', price: 2.75 },
    { id: 45, name: 'Operation Wildfire', icon: '🌋', price: 3.50 },
    { id: 46, name: 'Operation Hydra', icon: '🌊', price: 5.00 },
    { id: 47, name: 'Operation Riptide', icon: '🌀', price: 5.25 },
    { id: 48, name: 'Chromatic Scale', icon: '🎵', price: 4.75 },
    { id: 49, name: 'Ancient Collection', icon: '🏛️', price: 6.75 },
    { id: 50, name: 'Anubis Collection', icon: '🐺', price: 7.25 },
    { id: 51, name: 'Norse Collection', icon: '⚒️', price: 6.00 },
    { id: 52, name: 'Aztec Collection', icon: '🗿', price: 6.25 },
    { id: 53, name: 'Mirage Collection', icon: '🏜️', price: 5.00 },
    { id: 54, name: 'Inferno Collection', icon: '🔥', price: 4.50 },
    { id: 55, name: 'Nuke Collection', icon: '☢️', price: 5.50 },
    { id: 56, name: 'Vertigo Collection', icon: '🏢', price: 5.25 },
    { id: 57, name: 'Train Collection', icon: '🚂', price: 4.75 },
    { id: 58, name: 'Cobblestone Case', icon: '🏰', price: 7.75 },
    { id: 59, name: 'Overpass Case', icon: '🌉', price: 4.00 },
    { id: 60, name: 'Cache Collection', icon: '🏭', price: 3.75 },
    { id: 61, name: 'Dust 2 Collection', icon: '🏜️', price: 3.00 },
    { id: 62, name: 'Italy Collection', icon: '🇮🇹', price: 2.50 },
    { id: 63, name: 'Office Collection', icon: '🏢', price: 2.00 },
    { id: 64, name: 'Agency Collection', icon: '🏠', price: 4.50 },
    { id: 65, name: 'Militia Collection', icon: '🏚️', price: 2.75 },
    { id: 66, name: 'Assault Collection', icon: '🏗️', price: 3.00 },
    { id: 67, name: 'Safehouse Case', icon: '🏘️', price: 3.50 },
    { id: 68, name: 'Gods & Monsters', icon: '👹', price: 7.00 },
    { id: 69, name: 'Control Collection', icon: '🎮', price: 5.75 },
    { id: 70, name: 'Ancient Ruins', icon: '🗿', price: 6.50 },
    { id: 71, name: 'Cyber Attack', icon: '💻', price: 5.50 },
    { id: 72, name: 'Neon Rider', icon: '🏍️', price: 5.00 },
    { id: 73, name: 'Street Art', icon: '🎨', price: 4.25 },
    { id: 74, name: 'Graffiti Box', icon: '🖌️', price: 3.50 },
    { id: 75, name: 'Sticker Capsule', icon: '🎪', price: 1.75 },
    { id: 76, name: 'Souvenir Package', icon: '🎁', price: 8.75 },
    { id: 77, name: 'Championship Case', icon: '🏅', price: 8.25 },
    { id: 78, name: 'Legacy Case', icon: '👑', price: 9.50 },
    { id: 79, name: 'Ultimate Case', icon: '💫', price: 12.50 }
];

// Weapon/Item pools
const itemPools = {
    weapons: ['AK-47', 'M4A4', 'M4A1-S', 'AWP', 'Desert Eagle', 'USP-S', 'Glock-18', 'P90', 'MP7', 'MAC-10', 'UMP-45', 'Galil AR', 'FAMAS', 'SG 553', 'AUG'],
    skins: ['Asiimov', 'Dragon Lore', 'Fade', 'Doppler', 'Tiger Tooth', 'Crimson Web', 'Hyper Beast', 'Neo-Noir', 'Redline', 'Vulcan', 'Howl', 'Fire Serpent', 'Medusa', 'Gungnir'],
    knives: ['Karambit', 'Butterfly Knife', 'Bayonet', 'M9 Bayonet', 'Flip Knife', 'Gut Knife', 'Huntsman Knife', 'Bowie Knife', 'Falchion Knife', 'Shadow Daggers'],
    gloves: ['Sport Gloves', 'Driver Gloves', 'Hand Wraps', 'Moto Gloves', 'Specialist Gloves', 'Hydra Gloves'],
    icons: ['⚔️', '🗡️', '🔫', '💣', '🎯', '⭐', '💥', '🔥', '⚡', '💫', '✨', '🌟']
};

// Knife patterns and wear conditions
const knifePatterns = {
    'Fade': { rarity: 0.15, color: 'linear-gradient(135deg, #ff0080, #ff8c00, #ffd700)', multiplier: 1.5 },
    'Doppler': { rarity: 0.20, color: '#4169e1', multiplier: 1.3, phases: ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Ruby', 'Sapphire', 'Black Pearl'] },
    'Tiger Tooth': { rarity: 0.15, color: 'linear-gradient(135deg, #ff8c00, #ffd700)', multiplier: 1.2 },
    'Crimson Web': { rarity: 0.12, color: '#8b0000', multiplier: 1.4 },
    'Slaughter': { rarity: 0.10, color: '#ff1493', multiplier: 1.3 },
    'Case Hardened': { rarity: 0.10, color: 'linear-gradient(135deg, #4169e1, #87ceeb)', multiplier: 1.0 },
    'Marble Fade': { rarity: 0.08, color: 'linear-gradient(135deg, #ff0000, #ffd700, #4169e1)', multiplier: 1.6 },
    'Autotronic': { rarity: 0.05, color: '#1a1a1a', multiplier: 1.1 },
    'Gamma Doppler': { rarity: 0.05, color: 'linear-gradient(135deg, #00ff00, #32cd32)', multiplier: 1.4, phases: ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Emerald'] }
};

const wearConditions = {
    'Factory New': { abbr: 'FN', multiplier: 1.5, probability: 0.15 },
    'Minimal Wear': { abbr: 'MW', multiplier: 1.2, probability: 0.25 },
    'Field-Tested': { abbr: 'FT', multiplier: 1.0, probability: 0.35 },
    'Well-Worn': { abbr: 'WW', multiplier: 0.8, probability: 0.20 },
    'Battle-Scarred': { abbr: 'BS', multiplier: 0.6, probability: 0.05 }
};

// Knife-specific icons
const knifeIcons = {
    'Karambit': '🗡️',
    'Butterfly Knife': '🦋',
    'Bayonet': '⚔️',
    'M9 Bayonet': '🔪',
    'Flip Knife': '🪃',
    'Gut Knife': '🔪',
    'Huntsman Knife': '🗡️',
    'Bowie Knife': '⚔️',
    'Falchion Knife': '🗡️',
    'Shadow Daggers': '🗡️'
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
        <div class="case-card" data-case-id="${caseItem.id}">
            <div class="case-image">${caseItem.icon}</div>
            <div class="case-name">${caseItem.name}</div>
            <div class="case-price">$${caseItem.price.toFixed(2)}</div>
        </div>
    `).join('');

    // Add event delegation for case cards
    setupCaseClickHandlers();
}

// Setup click handlers for cases
function setupCaseClickHandlers() {
    const casesGrid = document.getElementById('casesGrid');

    // Remove existing listener if any
    casesGrid.replaceWith(casesGrid.cloneNode(true));
    const newCasesGrid = document.getElementById('casesGrid');

    newCasesGrid.addEventListener('click', (e) => {
        // Check if case card was clicked
        const caseCard = e.target.closest('.case-card');
        if (caseCard) {
            const caseId = parseInt(caseCard.dataset.caseId);
            openCase(caseId);
        }
    });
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

    // Knife modal listeners
    document.getElementById('closeKnifeModal').addEventListener('click', closeKnifeModal);
    document.getElementById('knifeContinueBtn').addEventListener('click', closeKnifeModal);
    document.getElementById('knifeOverlay').addEventListener('click', closeKnifeModal);

    // Inspect modal listeners
    document.getElementById('closeInspectModal').addEventListener('click', closeInspectModal);
    document.getElementById('inspectCloseBtn').addEventListener('click', closeInspectModal);
    document.getElementById('inspectOverlay').addEventListener('click', closeInspectModal);

    // Cheat menu close button
    document.getElementById('closeCheatMenu').addEventListener('click', () => {
        document.getElementById('cheatMenu').classList.remove('active');
    });

    // Sell all button
    document.getElementById('sellAllBtn').addEventListener('click', sellAllUnlocked);
}

// Toggle instant skip
function toggleInstaSkip() {
    instaSkip = document.getElementById('instaSkipToggle').checked;
    console.log('Instant skip toggled:', instaSkip);
    const label = document.querySelector('.toggle-label');
    if (instaSkip) {
        label.classList.add('active');
    } else {
        label.classList.remove('active');
    }
}

// Generate random item based on rarity probabilities
function generateRandomItem(casePrice) {
    let rand = Math.random();

    // Lucky mode: boost rare item chances
    if (luckyMode) {
        // Shift probability towards rarer items
        rand = Math.pow(rand, 3); // Cube the random number to favor lower values (rarer items)
    }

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
    let isKnife = false;
    let isGlove = false;
    let knifeData = null;

    // Contraband - Always M4A4 Howl
    if (selectedRarity === 'contraband') {
        itemName = 'M4A4 | Howl';
    }
    // Exceedingly Rare - Knives and Gloves
    else if (selectedRarity === 'exceedingly_rare') {
        if (Math.random() > 0.5) {
            const knife = itemPools.knives[Math.floor(Math.random() * itemPools.knives.length)];
            const pattern = selectKnifePattern();
            const wear = selectWearCondition();

            isKnife = true;
            knifeData = {
                knifeType: knife,
                pattern: pattern.name,
                patternColor: pattern.color,
                patternPhase: pattern.phase,
                wear: wear.name,
                wearAbbr: wear.abbr,
                patternMultiplier: pattern.multiplier,
                wearMultiplier: wear.multiplier,
                blueGem: pattern.blueGem || false
            };

            let patternName = pattern.name;
            if (pattern.phase) {
                patternName += ` (${pattern.phase})`;
            }
            if (pattern.blueGem) {
                patternName = 'Case Hardened (Blue Gem)';
            }

            itemName = `★ ${knife} | ${patternName}`;
        } else {
            const glove = itemPools.gloves[Math.floor(Math.random() * itemPools.gloves.length)];
            isGlove = true;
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

    let value = casePrice * rarityData.multiplier * (0.8 + Math.random() * 0.4);

    // Apply knife pattern and wear multipliers
    if (isKnife && knifeData) {
        value *= knifeData.patternMultiplier * knifeData.wearMultiplier;
        if (knifeData.blueGem) {
            value *= 3; // Blue gems are worth 3x more!
        }
    }

    const itemIcon = isKnife && knifeData ? (knifeIcons[knifeData.knifeType] || '🔪') : icon;

    // Generate CS:GO-style stats for ALL items
    const itemStats = generateItemStats(isKnife, isGlove, knifeData);

    return {
        name: itemName,
        rarity: selectedRarity,
        rarityName: rarityData.name,
        color: rarityData.color,
        value: parseFloat(value.toFixed(2)),
        icon: itemIcon,
        isKnife: isKnife,
        isGlove: isGlove,
        knifeData: knifeData,
        stats: itemStats
    };
}

// Generate CS:GO-style item stats
function generateItemStats(isKnife, isGlove, knifeData) {
    // Generate float value (0.00 - 1.00)
    // Lower float = better condition
    let floatValue;

    if (isKnife && knifeData) {
        // Knives use wear condition to determine float range
        const wearRanges = {
            'Factory New': [0.00, 0.07],
            'Minimal Wear': [0.07, 0.15],
            'Field-Tested': [0.15, 0.38],
            'Well-Worn': [0.38, 0.45],
            'Battle-Scarred': [0.45, 1.00]
        };
        const range = wearRanges[knifeData.wear] || [0.15, 0.38];
        floatValue = range[0] + Math.random() * (range[1] - range[0]);
    } else {
        // Regular items get random float
        floatValue = Math.random();
    }

    // Generate pattern index (0-999)
    const patternIndex = Math.floor(Math.random() * 1000);

    // Generate paint seed (1-1000)
    const paintSeed = Math.floor(Math.random() * 1000) + 1;

    // Generate paint index (based on rarity)
    const paintIndex = Math.floor(Math.random() * 500) + 1;

    // Generate def index (item definition index)
    const defIndex = Math.floor(Math.random() * 1000) + 1;

    // Determine wear name from float
    let wearName;
    if (floatValue < 0.07) wearName = 'Factory New';
    else if (floatValue < 0.15) wearName = 'Minimal Wear';
    else if (floatValue < 0.38) wearName = 'Field-Tested';
    else if (floatValue < 0.45) wearName = 'Well-Worn';
    else wearName = 'Battle-Scarred';

    // Override with knife wear if it's a knife
    if (isKnife && knifeData) {
        wearName = knifeData.wear;
    }

    // Determine float quality
    let floatQuality = 'Average';
    if (floatValue < 0.001) floatQuality = 'Perfect';
    else if (floatValue < 0.01) floatQuality = 'Excellent';
    else if (floatValue < 0.05) floatQuality = 'Very Good';
    else if (floatValue < 0.15) floatQuality = 'Good';
    else if (floatValue > 0.95) floatQuality = 'Very Poor';
    else if (floatValue > 0.80) floatQuality = 'Poor';

    return {
        float: parseFloat(floatValue.toFixed(8)),
        floatQuality: floatQuality,
        wear: wearName,
        patternIndex: patternIndex,
        paintSeed: paintSeed,
        paintIndex: paintIndex,
        defIndex: defIndex
    };
}

// Select random knife pattern with weighted probabilities
function selectKnifePattern() {
    const patterns = Object.entries(knifePatterns);
    const rand = Math.random();
    let cumulative = 0;

    for (const [name, data] of patterns) {
        cumulative += data.rarity;
        if (rand <= cumulative) {
            let phase = null;
            let blueGem = false;

            // Special handling for Doppler phases
            if (data.phases) {
                const phaseRand = Math.random();
                if (name === 'Doppler') {
                    if (phaseRand < 0.02) phase = 'Black Pearl';
                    else if (phaseRand < 0.05) phase = 'Sapphire';
                    else if (phaseRand < 0.08) phase = 'Ruby';
                    else phase = data.phases[Math.floor(Math.random() * 4)]; // Phase 1-4
                } else if (name === 'Gamma Doppler') {
                    if (phaseRand < 0.05) phase = 'Emerald';
                    else phase = data.phases[Math.floor(Math.random() * 4)]; // Phase 1-4
                }
            }

            // Case Hardened blue gem chance
            if (name === 'Case Hardened' && Math.random() < 0.05) {
                blueGem = true;
            }

            return {
                name: name,
                color: data.color,
                multiplier: data.multiplier,
                phase: phase,
                blueGem: blueGem
            };
        }
    }

    // Fallback
    return {
        name: 'Fade',
        color: knifePatterns['Fade'].color,
        multiplier: knifePatterns['Fade'].multiplier,
        phase: null,
        blueGem: false
    };
}

// Select random wear condition with weighted probabilities
function selectWearCondition() {
    const wears = Object.entries(wearConditions);
    const rand = Math.random();
    let cumulative = 0;

    for (const [name, data] of wears) {
        cumulative += data.probability;
        if (rand <= cumulative) {
            return {
                name: name,
                abbr: data.abbr,
                multiplier: data.multiplier
            };
        }
    }

    // Fallback
    return {
        name: 'Field-Tested',
        abbr: 'FT',
        multiplier: 1.0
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

    // Update inventory display
    renderInventory();

    // If it's a knife, show special knife reveal modal
    if (item.isKnife) {
        showKnifeReveal(item);
        return;
    }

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

    // Play celebration for rare items
    if (['mythical', 'legendary', 'ancient', 'exceedingly_rare', 'contraband'].includes(item.rarity)) {
        celebrateRareItem();
    }
}

// Show special knife reveal modal
function showKnifeReveal(item) {
    // Close the case opening modal first
    const caseModal = document.getElementById('caseOpeningModal');
    caseModal.classList.remove('active');

    // Show knife modal
    const knifeModal = document.getElementById('knifeModal');
    const knifeData = item.knifeData;

    // Update knife icon
    document.getElementById('knifeIconSpin').textContent = item.icon;

    // Update knife name
    document.getElementById('knifeName').textContent = item.name;

    // Update pattern
    let patternText = knifeData.pattern;
    if (knifeData.patternPhase) {
        patternText += ` (${knifeData.patternPhase})`;
    }
    if (knifeData.blueGem) {
        patternText = 'Case Hardened (Blue Gem 💎)';
    }
    document.getElementById('knifePattern').textContent = patternText;

    // Update wear
    document.getElementById('knifeWear').textContent = `${knifeData.wear} (${knifeData.wearAbbr})`;

    // Update value
    document.getElementById('knifeValueDisplay').textContent = `$${item.value.toFixed(2)}`;

    // Update glow color based on pattern
    const knifeGlow = document.getElementById('knifeGlow');
    knifeGlow.style.background = `radial-gradient(circle, ${knifeData.patternColor}, transparent)`;

    // Show modal
    knifeModal.classList.add('active');

    // Play celebration
    celebrateRareItem();
}

// Close knife reveal modal
function closeKnifeModal() {
    const knifeModal = document.getElementById('knifeModal');
    knifeModal.classList.remove('active');
}

// Show item inspection modal
function showInspectModal(item) {
    const modal = document.getElementById('inspectModal');

    // Update item display
    document.getElementById('inspectIcon').textContent = item.icon;
    document.getElementById('inspectName').textContent = item.name;
    document.getElementById('inspectRarity').textContent = item.rarityName;
    document.getElementById('inspectRarity').style.color = item.color;

    // Update stats
    document.getElementById('statFloat').textContent = item.stats.float.toFixed(8);
    document.getElementById('statFloatQuality').textContent = item.stats.floatQuality;
    document.getElementById('statWear').textContent = item.stats.wear;
    document.getElementById('statPattern').textContent = item.stats.patternIndex;
    document.getElementById('statPaintSeed').textContent = item.stats.paintSeed;
    document.getElementById('statPaintIndex').textContent = item.stats.paintIndex;
    document.getElementById('statDefIndex').textContent = item.stats.defIndex;
    document.getElementById('statValue').textContent = `$${item.value.toFixed(2)}`;

    // Color code float quality
    const floatQualityElement = document.getElementById('statFloatQuality');
    floatQualityElement.className = 'stat-value quality';
    if (item.stats.floatQuality === 'Perfect' || item.stats.floatQuality === 'Excellent') {
        floatQualityElement.classList.add('quality-perfect');
    } else if (item.stats.floatQuality === 'Very Good' || item.stats.floatQuality === 'Good') {
        floatQualityElement.classList.add('quality-good');
    } else if (item.stats.floatQuality === 'Poor' || item.stats.floatQuality === 'Very Poor') {
        floatQualityElement.classList.add('quality-poor');
    }

    // Show modal
    modal.classList.add('active');
}

// Close inspect modal
function closeInspectModal() {
    const modal = document.getElementById('inspectModal');
    modal.classList.remove('active');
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
        const isLocked = item.locked || false;
        const lockIcon = isLocked ? '🔒' : '🔓';
        const lockClass = isLocked ? 'locked' : '';

        // Add knife badge if it's a knife
        let knifeBadge = '';
        let knifeDetails = '';
        if (item.isKnife && item.knifeData) {
            knifeBadge = '<div class="knife-badge">★ KNIFE ★</div>';
            let patternText = item.knifeData.pattern;
            if (item.knifeData.patternPhase) {
                patternText += ` (${item.knifeData.patternPhase})`;
            }
            if (item.knifeData.blueGem) {
                patternText = 'Blue Gem 💎';
            }
            knifeDetails = `
                <div class="knife-info">
                    <div class="knife-pattern-tag">${patternText}</div>
                    <div class="knife-wear-tag">${item.knifeData.wearAbbr}</div>
                </div>
            `;
        }

        // Add float badge for very good floats
        let floatBadge = '';
        if (item.stats.float < 0.01) {
            floatBadge = `<div class="float-badge perfect">Float: ${item.stats.float.toFixed(4)}</div>`;
        } else if (item.stats.float < 0.05) {
            floatBadge = `<div class="float-badge good">Float: ${item.stats.float.toFixed(4)}</div>`;
        }

        return `
            <div class="inventory-item rarity-${item.rarity} ${lockClass} ${item.isKnife ? 'is-knife' : ''}" data-item-index="${actualIndex}">
                <button class="lock-btn" onclick="toggleLock(${actualIndex})" title="${isLocked ? 'Unlock' : 'Lock'}">${lockIcon}</button>
                ${knifeBadge}
                ${floatBadge}
                <span class="inventory-item-icon">${item.icon}</span>
                <div class="inventory-item-name">${item.name}</div>
                ${knifeDetails}
                <div class="item-stats-preview">
                    <span class="stat-preview">Float: ${item.stats.float.toFixed(4)}</span>
                    <span class="stat-preview">Wear: ${item.stats.wear}</span>
                </div>
                <div class="inventory-item-value">$${item.value.toFixed(2)}</div>
                <button class="inspect-btn" onclick="inspectItem(${actualIndex})">🔍 Inspect</button>
                <button class="sell-btn" onclick="sellItem(${actualIndex})" ${isLocked ? 'disabled' : ''}>Sell</button>
            </div>
        `;
    }).join('');
}

// Inspect item function
function inspectItem(index) {
    const item = inventory[index];
    showInspectModal(item);
}

// Make function globally accessible
window.inspectItem = inspectItem;

// Sell an item from inventory
function sellItem(index) {
    const item = inventory[index];
    if (item.locked) {
        alert('This item is locked! Unlock it first to sell.');
        return;
    }
    balance += item.value;
    inventory.splice(index, 1);
    updateBalance();
    renderInventory();
}

// Toggle lock on item
function toggleLock(index) {
    inventory[index].locked = !inventory[index].locked;
    renderInventory();
}

// Sell all unlocked items
function sellAllUnlocked() {
    let totalValue = 0;
    let soldCount = 0;

    inventory = inventory.filter(item => {
        if (!item.locked) {
            totalValue += item.value;
            soldCount++;
            return false;
        }
        return true;
    });

    if (soldCount > 0) {
        balance += totalValue;
        updateBalance();
        renderInventory();
        alert(`Sold ${soldCount} items for $${totalValue.toFixed(2)}!`);
    } else {
        alert('No unlocked items to sell!');
    }
}

// Make functions globally accessible
window.toggleLock = toggleLock;
window.sellAllUnlocked = sellAllUnlocked;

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



// Cheat Functions
function cheatInfiniteMoney() {
    console.log('Cheat: Infinite money activated');
    balance = 999999;
    updateBalance();
    alert('💰 Infinite money activated! Balance set to $999,999');
}

function cheatAddMoney() {
    balance += 10000;
    updateBalance();
    alert('💵 Added $10,000 to your balance!');
}

function cheatAllRarities() {
    const rarityItems = [
        { name: 'P250 | Sand Dune', rarity: 'common', icon: '🔫', value: 1 },
        { name: 'P90 | Sand Spray', rarity: 'uncommon', icon: '🔫', value: 5 },
        { name: 'AK-47 | Redline', rarity: 'rare', icon: '⚔️', value: 15 },
        { name: 'M4A4 | Asiimov', rarity: 'mythical', icon: '🔫', value: 40 },
        { name: 'AK-47 | Vulcan', rarity: 'legendary', icon: '⚔️', value: 90 },
        { name: 'AWP | Dragon Lore', rarity: 'ancient', icon: '🐉', value: 225 },
        { name: '★ Karambit | Fade', rarity: 'exceedingly_rare', icon: '🔪', value: 1000 },
        { name: 'M4A4 | Howl', rarity: 'contraband', icon: '🔥', value: 2500 }
    ];

    rarityItems.forEach(item => inventory.push(item));
    renderInventory();
    alert('🎁 Added one item of each rarity to your inventory!');
}

function cheatLegendaryItem() {
    const item = {
        name: 'AK-47 | Fire Serpent',
        rarity: 'legendary',
        icon: '🐍',
        value: 150
    };
    inventory.push(item);
    renderInventory();
    alert('⭐ Added AK-47 | Fire Serpent to your inventory!');
}

function cheatKnife() {
    const knives = [
        '★ Karambit | Fade',
        '★ Butterfly | Doppler',
        '★ Bayonet | Tiger Tooth',
        '★ M9 Bayonet | Crimson Web',
        '★ Talon | Slaughter'
    ];
    const knife = knives[Math.floor(Math.random() * knives.length)];
    const item = {
        name: knife,
        rarity: 'exceedingly_rare',
        icon: '🔪',
        value: 800 + Math.random() * 400
    };
    inventory.push(item);
    renderInventory();
    alert(`🔪 Added ${knife} to your inventory!`);
}

function cheatContraband() {
    const item = {
        name: 'M4A4 | Howl',
        rarity: 'contraband',
        icon: '🔥',
        value: 2500
    };
    inventory.push(item);
    renderInventory();
    alert('🟧 Added M4A4 | Howl (Contraband) to your inventory!');
}

function cheatResetStats() {
    stats = {
        totalCasesOpened: 0,
        totalSpent: 0,
        totalEarned: 0,
        bestItem: null
    };
    updateStats();
    alert('📊 Stats have been reset!');
}

function cheatClearInventory() {
    if (confirm('Are you sure you want to clear your entire inventory?')) {
        inventory = [];
        renderInventory();
        alert('🗑️ Inventory cleared!');
    }
}

function cheatLuckyMode() {
    luckyMode = true;
    if (luckyModeTimeout) clearTimeout(luckyModeTimeout);

    luckyModeTimeout = setTimeout(() => {
        luckyMode = false;
        alert('🍀 Lucky Mode has expired!');
    }, 5 * 60 * 1000); // 5 minutes

    alert('🍀 Lucky Mode activated for 5 minutes! Rare items are now 10x more likely!');
}

// Make cheat functions globally accessible
window.cheatInfiniteMoney = cheatInfiniteMoney;
window.cheatAddMoney = cheatAddMoney;
window.cheatAllRarities = cheatAllRarities;
window.cheatLegendaryItem = cheatLegendaryItem;
window.cheatKnife = cheatKnife;
window.cheatContraband = cheatContraband;
window.cheatResetStats = cheatResetStats;
window.cheatClearInventory = cheatClearInventory;
window.cheatLuckyMode = cheatLuckyMode;

// Toggle cheat menu with secret key combo (Ctrl+Shift+C)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        const cheatMenu = document.getElementById('cheatMenu');
        cheatMenu.classList.toggle('active');
    }
});

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

