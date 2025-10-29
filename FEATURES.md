# CS Case Opening Game - Feature Guide

## 🎯 Main Interface

### Header Section
```
┌──────────────────────────────────────────────────────────────────────┐
│  🎮 CS CASES      💰 1000.00   [⚡ Instant Skip]   📊 Drop Rates     │
└──────────────────────────────────────────────────────────────────────┘
```

### Statistics Bar
```
┌──────────────────────────────────────────────────────────────────────────┐
│  Cases Opened │ Total Spent │ Total Earned │ Profit/Loss │ Best Item    │
│       0       │   $0.00     │    $0.00     │   $0.00     │  None yet    │
└──────────────────────────────────────────────────────────────────────────┘
```

### Cases Section (Horizontal Scroll)
```
┌─────────────────────────────────────────────────────────────────────────┐
│  Available Cases (79)                                                   │
│  [Sort: Default ▼]  [Filter: All Prices ▼]                             │
│                                                                          │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐      │
│  │ 🔫 │ │ 🔪 │ │ 💎 │ │ 🐉 │ │ 🔥 │ │ 🌈 │ │ ✨ │ │ ☢️ │ │ 🧤 │ ──► │
│  │Wpn │ │Knf │ │Elt │ │Drg │ │Phx │ │Chr │ │Spc │ │Gam │ │Glv │      │
│  │2.50│ │5.00│ │10.0│ │15.0│ │3.00│ │4.50│ │6.00│ │7.50│ │12.0│      │
│  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘      │
│  ◄──────────────── Scroll to see all 79 cases ──────────────►          │
└─────────────────────────────────────────────────────────────────────────┘
```

## 🎰 Case Opening Animation

### Reel Animation
```
┌──────────────────────────────────────────────────────────────┐
│                    Case Opening                              │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                         │                              │  │
│  │  [Item] [Item] [Item]  │  [Item] [Item] [Item]       │  │
│  │                         │                              │  │
│  └────────────────────────────────────────────────────────┘  │
│                           ▲                                  │
│                      Indicator                               │
│                                                              │
│  Items scroll from right to left, slowing down to reveal    │
│  your winning item at the center indicator line             │
└──────────────────────────────────────────────────────────────┘
```

### Result Display
```
┌──────────────────────────────────────────────────────────────┐
│                    ✨ YOU WON! ✨                            │
│                                                              │
│              ┌─────────────────────┐                         │
│              │        ⚔️           │                         │
│              │                     │                         │
│              │  AK-47 | Vulcan     │                         │
│              │    CLASSIFIED       │                         │
│              │      $25.00         │                         │
│              └─────────────────────┘                         │
│                                                              │
│         [Open Another ($2.50)]                               │
└──────────────────────────────────────────────────────────────┘
```

## 📦 Inventory System

```
┌─────────────────────────────────────────────────────────────┐
│                    Your Inventory                           │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │    ⚔️    │  │    🔫    │  │    💎    │  │    ⭐    │   │
│  │ AK-47    │  │ M4A4     │  │ AWP      │  │ Knife    │   │
│  │ Vulcan   │  │ Asiimov  │  │ Redline  │  │ Fade     │   │
│  │  $25.00  │  │  $15.00  │  │  $8.00   │  │  $150.00 │   │
│  │  [SELL]  │  │  [SELL]  │  │  [SELL]  │  │  [SELL]  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Drop Rates Modal

```
┌──────────────────────────────────────────────────────────────┐
│              Drop Rates & Probabilities                  [×] │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ Contraband  │  │ Exceedingly │  │   Covert    │         │
│  │   Orange    │  │     Rare    │  │ Ancient(Red)│         │
│  │    0.01%    │  │    0.03%    │  │    0.06%    │         │
│  │   250x      │  │    100x     │  │     20x     │         │
│  │ M4A4 Howl   │  │ ★ Knives    │  │ AWP Dragon  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ Classified  │  │ Restricted  │  │  Mil-Spec   │         │
│  │ Legendary   │  │  Mythical   │  │    Rare     │         │
│  │    0.26%    │  │    0.64%    │  │    3.2%     │         │
│  │     10x     │  │     5x      │  │     2x      │         │
│  │ AK-47 Vulcan│  │ M4A4 Asiimov│  │ AK Redline  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐                          │
│  │ Industrial  │  │  Consumer   │                          │
│  │  Uncommon   │  │   Common    │                          │
│  │   15.98%    │  │   79.92%    │                          │
│  │    0.8x     │  │    0.3x     │                          │
│  │ P90 Spray   │  │ P250 Dune   │                          │
│  └─────────────┘  └─────────────┘                          │
│                                                              │
│  💡 Item values = case price × rarity multiplier            │
│  🎲 Each opening is independent with same probabilities     │
└──────────────────────────────────────────────────────────────┘
```

## 🎮 Controls & Features

### Instant Skip Toggle ⚡
- **Location**: Header, next to balance
- **Function**: Skip case opening animation
- **When OFF**: Full 4-second reel animation with suspense
- **When ON**: Instant result display (perfect for mass openings)
- **Visual**: Toggle glows blue when active
- **Tip**: Great for opening multiple cases quickly!

### Sorting Options
- **Default Order**: Cases appear in their original ID order
- **Price: Low to High**: Cheapest cases first ($2.00 → $25.00)
- **Price: High to Low**: Most expensive first ($25.00 → $2.00)
- **Name: A-Z**: Alphabetical order

### Price Filters
- **All Prices**: Show all 79 cases
- **$0 - $5**: Budget cases (great for starting out)
- **$5 - $10**: Mid-range cases
- **$10 - $15**: Premium cases
- **$15 - $20**: High-tier cases
- **$20+**: Ultimate cases (highest rewards)

### Keyboard Shortcuts
- **Scroll Cases**: Use mouse wheel or trackpad on cases section
- **Close Modals**: Click outside modal or press × button

## 🎨 Rarity Color Guide

| Rarity | Color | Visual |
|--------|-------|--------|
| Consumer Grade | White | ⚪ |
| Industrial Grade | Light Blue | 🔵 |
| Mil-Spec | Dark Blue | 🟦 |
| Restricted | Purple | 🟣 |
| Classified | Pink | 🟪 |
| Covert | Red | 🟥 |
| Exceedingly Rare | Gold | 🟨 |
| Contraband | Orange | 🟧 |

## 💡 Pro Tips

1. **Start Small**: Begin with cheaper cases to build your balance
2. **Watch Your Stats**: Keep an eye on profit/loss to manage your budget
3. **Sell Wisely**: Consider selling common items to fund more openings
4. **Filter Smart**: Use price filters to find cases in your budget
5. **Chase Rare Items**: Higher-priced cases have better value multipliers
6. **Track Progress**: Your best item is always displayed in stats
7. **Celebrate Wins**: Rare items trigger confetti celebrations!
8. **Use Instant Skip**: Enable ⚡ Instant Skip for rapid case opening sessions
9. **Toggle Strategically**: Turn off instant skip for rare items to enjoy the animation
10. **Mass Opening**: Use instant skip + "Open Another" for quick bulk openings

## 🏆 Special Items

### Contraband (0.01% chance)
- Always drops: **M4A4 | Howl**
- 250x value multiplier
- Rarest item in the game
- Orange border and glow

### Exceedingly Rare (0.03% chance)
- **★ Knives** (Karambit, Butterfly, Bayonet, etc.)
- **★ Gloves** (Sport, Driver, Moto, etc.)
- 100x value multiplier
- Gold border and glow
- Special ★ prefix

### High-Tier Weapons
- Covert and Classified tiers
- Chance for special weapons
- 10x - 20x multipliers
- Red/Pink borders

Enjoy the thrill of case opening! 🎰✨

