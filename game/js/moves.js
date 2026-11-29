const MOVE_TABLE = Object.freeze({
  spear: {
    light: { name: 'Needle Thread', reach: 238, damage: 9, startup: 0.16, active: 0.10, recovery: 0.30, energy: 0 },
    heavy: { name: 'Falling Banner', reach: 315, damage: 19, startup: 0.34, active: 0.16, recovery: 0.52, energy: 0 },
    special: { name: 'Vermilion Tide', reach: 820, damage: 22, startup: 0.30, active: 0.12, recovery: 0.48, energy: 35, cooldown: 1.40 }
  },
  blade: {
    light: { name: 'Silk Cut', reach: 126, damage: 7, startup: 0.08, active: 0.10, recovery: 0.16, energy: 0 },
    heavy: { name: 'Twin Crescent', reach: 180, damage: 14, startup: 0.20, active: 0.14, recovery: 0.28, energy: 0 },
    special: { name: 'Jade Scissors', reach: 820, damage: 20, startup: 0.22, active: 0.12, recovery: 0.32, energy: 35, cooldown: 1.20 }
  }
});
const ROSTER = [
 { id: 'spear', name: 'VERMILION', title: 'THE BANNER KEEPER', style: 'REACH', color: '#bc3526', speed: 205, height: 392 },
 { id: 'blade', name: 'JADE', title: 'THE SILK REBEL', style: 'RUSH', color: '#167f76', speed: 295, height: 344 }
];
