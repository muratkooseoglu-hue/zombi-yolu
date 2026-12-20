// Heroes lead the squad and change how everyone shoots.
export const HEROES = {
  rifleman: {
    id: 'rifleman',
    name: 'Tüfekçi',
    desc: 'Dengeli ve güvenilir. Sabit ateş, iyi menzil.',
    cost: 0,
    color: 0x4f7d3a,
    weapon: { rate: 1, damage: 1, spread: 0, shots: 1, life: 0.62, pierce: 0, speed: 52, size: 1, tint: [3.2, 2.4, 1.0] },
  },
  gunner: {
    id: 'gunner',
    name: 'Pompalıcı',
    desc: 'Pompalı takımı. Üç saçma yayar — kalabalığı biçer.',
    cost: 600,
    color: 0x2f5f8f,
    weapon: { rate: 0.85, damage: 0.55, spread: 0.16, shots: 3, life: 0.5, pierce: 0, speed: 48, size: 0.9, tint: [1.4, 2.6, 3.4] },
  },
  sniper: {
    id: 'sniper',
    name: 'Nişancı',
    desc: 'Yavaş ama ağır mermiler 3 zombiyi deler.',
    cost: 1400,
    color: 0x6b5a3a,
    weapon: { rate: 0.55, damage: 2.4, spread: 0, shots: 1, life: 0.85, pierce: 3, speed: 75, size: 1.3, tint: [3.4, 1.4, 3.0] },
  },
  flamer: {
    id: 'flamer',
    name: 'Alevci',
    desc: 'Kısa menzil ateş fırtınası. Yakına geleni eritir.',
    cost: 2500,
    color: 0x8f3a22,
    weapon: { rate: 1.6, damage: 0.75, spread: 0.32, shots: 1, life: 0.32, pierce: 1, speed: 34, size: 2.2, tint: [2.4, 1.0, 0.2], flame: true },
  },
};

export const HERO_ORDER = ['rifleman', 'gunner', 'sniper', 'flamer'];

// Permanent upgrades bought with coins between runs.
export const UPGRADES = {
  squad: { name: 'Takviye', desc: '+3 başlangıç askeri', base: 60, max: 15, icon: '👥' },
  damage: { name: 'Ateş Gücü', desc: '+%15 mermi hasarı', base: 80, max: 15, icon: '💥' },
  rate: { name: 'Ateş Hızı', desc: '+%10 ateş hızı', base: 80, max: 15, icon: '⚡' },
  coin: { name: 'Yağmacı', desc: '+%10 daha çok para', base: 100, max: 10, icon: '💰' },
};

export function upgradeCost(id, level) {
  return Math.round(UPGRADES[id].base * Math.pow(1.45, level));
}

export function playerStats(save) {
  const u = save.upgrades;
  return {
    startSquad: 5 + u.squad * 3,
    damage: 1 + u.damage * 0.15,
    rate: 1 + u.rate * 0.1,
    coinMul: 1 + u.coin * 0.1,
  };
}
