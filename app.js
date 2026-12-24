// ================== ПРЕДМЕТЫ ==================
const ITEMS = {
    coin: { id:'coin', name:'Монета', icon:'🪙', desc:'Шанс Орла 50%.', baseReward:1, income:0.1, reqChain:8, reqUpgrades:40, upgrades:[
        {id:'c_chance',name:'Истинный край',desc:'+2% к шансу орла',baseCost:10,costMult:1.8,maxLevel:30,unlockReq:0},
        {id:'c_income',name:'Золотая жила',desc:'+15% к доходу',baseCost:15,costMult:1.7,maxLevel:20,unlockReq:0},
        {id:'c_chain',name:'Цепь судьбы',desc:'+5% к награде за шаг цепи',baseCost:50,costMult:2.2,maxLevel:15,unlockReq:2},
        {id:'c_crit',name:'Критический орёл',desc:'+5% шанс крита',baseCost:250,costMult:2.5,maxLevel:10,unlockReq:5},
        {id:'c_ins',name:'Страховка',desc:'Сохраняет 10% цепи',baseCost:300,costMult:2.8,maxLevel:8,unlockReq:10}
    ]},
    dice: { id:'dice', name:'Кости', icon:'🎲', desc:'Бросай кость. 6 — джекпот.', baseReward:5, income:1, reqChain:15, reqUpgrades:60, upgrades:[
        {id:'d_edge1',name:'Грань один',desc:'+10% шанс 6',baseCost:100,costMult:1.9,maxLevel:10,unlockReq:0},
        {id:'d_edge2',name:'Грань два',desc:'+15% к награде',baseCost:150,costMult:1.8,maxLevel:15,unlockReq:0},
        {id:'d_throw',name:'Механизм броска',desc:'+5% к мин. грани',baseCost:300,costMult:2.2,maxLevel:5,unlockReq:2},
        {id:'d_crit',name:'Бросок судьбы',desc:'+5% шанс крита',baseCost:500,costMult:2.5,maxLevel:8,unlockReq:5},
        {id:'d_combo',name:'Комбо',desc:'+10% при серии 3+',baseCost:700,costMult:2.4,maxLevel:10,unlockReq:10}
    ]},
    deck: { id:'deck', name:'Колода', icon:'🃏', desc:'Тяни карту. Туз — джекпот.', baseReward:10, income:5, reqChain:25, reqUpgrades:80, upgrades:[
        {id:'k_ace',name:'Туз в рукаве',desc:'+5% шанс Туза',baseCost:500,costMult:2.0,maxLevel:10,unlockReq:0},
        {id:'k_face',name:'Королевская масть',desc:'+20% к награде',baseCost:800,costMult:1.9,maxLevel:15,unlockReq:0},
        {id:'k_shuffle',name:'Тасование',desc:'+10% к мин. рангу',baseCost:1200,costMult:2.3,maxLevel:5,unlockReq:2},
        {id:'k_crit',name:'Джокер',desc:'+5% шанс крита',baseCost:2000,costMult:2.5,maxLevel:8,unlockReq:5},
        {id:'k_stack',name:'Краплёная колода',desc:'+10% при серии 4+',baseCost:3000,costMult:2.4,maxLevel:10,unlockReq:10}
    ]},
    wheel: { id:'wheel', name:'Колесо', icon:'🎡', desc:'Крути колесо.', baseReward:25, income:25, reqChain:35, reqUpgrades:100, upgrades:[
        {id:'w_luck',name:'Смазка',desc:'+5% шанс хорошего сектора',baseCost:2000,costMult:2.0,maxLevel:10,unlockReq:0},
        {id:'w_mult',name:'Множитель',desc:'+15% к награде',baseCost:3000,costMult:1.9,maxLevel:15,unlockReq:0},
        {id:'w_spin',name:'Инерция',desc:'+10% к мин. множителю',baseCost:5000,costMult:2.3,maxLevel:5,unlockReq:2},
        {id:'w_crit',name:'Джекпот',desc:'+5% шанс крита',baseCost:8000,costMult:2.5,maxLevel:8,unlockReq:5},
        {id:'w_combo',name:'Серия',desc:'+10% при серии 5+',baseCost:12000,costMult:2.4,maxLevel:10,unlockReq:10}
    ]},
    drop: { id:'drop', name:'Падение', icon:'🪨', desc:'Поймай камень в зоне.', baseReward:150, income:150, reqChain:50, reqUpgrades:120, upgrades:[
        {id:'p_zone',name:'Широкая зона',desc:'+10% к ширине зоны',baseCost:10000,costMult:2.0,maxLevel:10,unlockReq:0},
        {id:'p_speed',name:'Замедление',desc:'-5% к скорости',baseCost:15000,costMult:2.0,maxLevel:8,unlockReq:0},
        {id:'p_reward',name:'Тяжёлый камень',desc:'+20% к награде',baseCost:20000,costMult:1.9,maxLevel:15,unlockReq:2},
        {id:'p_crit',name:'Точное попадание',desc:'+5% шанс крита',baseCost:30000,costMult:2.5,maxLevel:8,unlockReq:5},
        {id:'p_combo',name:'Цепь падений',desc:'+10% при серии 5+',baseCost:50000,costMult:2.4,maxLevel:10,unlockReq:10}
    ]},
    spark: { id:'spark', name:'Ток', icon:'⚡', desc:'Останови заряд в зоне.', baseReward:1000, income:1000, reqChain:70, reqUpgrades:150, upgrades:[
        {id:'s_zone',name:'Стабилизатор',desc:'+10% к зоне',baseCost:50000,costMult:2.0,maxLevel:10,unlockReq:0},
        {id:'s_speed',name:'Конденсатор',desc:'-5% к скорости',baseCost:75000,costMult:2.0,maxLevel:8,unlockReq:0},
        {id:'s_reward',name:'Сверхпроводник',desc:'+20% к награде',baseCost:100000,costMult:1.9,maxLevel:15,unlockReq:2},
        {id:'s_crit',name:'Разряд',desc:'+5% шанс крита',baseCost:150000,costMult:2.5,maxLevel:8,unlockReq:5},
        {id:'s_combo',name:'Цепь тока',desc:'+10% при серии 5+',baseCost:250000,costMult:2.4,maxLevel:10,unlockReq:10}
    ]},
    crystal: { id:'crystal', name:'Кристалл', icon:'💎', desc:'Угадай кристалл с наградой. 5 кристаллов!', baseReward:10000, income:10000, reqChain:100, reqUpgrades:200, upgrades:[
        {id:'cr_luck',name:'Ясновидение',desc:'+5% шанс угадать',baseCost:250000,costMult:2.0,maxLevel:10,unlockReq:0},
        {id:'cr_reward',name:'Огранка',desc:'+20% к награде',baseCost:400000,costMult:1.9,maxLevel:15,unlockReq:0},
        {id:'cr_crit',name:'Сияние',desc:'+5% шанс крита',baseCost:600000,costMult:2.5,maxLevel:8,unlockReq:2},
        {id:'cr_multi',name:'Мультикристалл',desc:'+1 шанс выбрать 2 кристалла',baseCost:800000,costMult:2.3,maxLevel:3,unlockReq:5},
        {id:'cr_combo',name:'Кристальная сеть',desc:'+10% при серии 5+',baseCost:1000000,costMult:2.4,maxLevel:10,unlockReq:10}
    ]}
};
const ITEM_ORDER = ['coin','dice','deck','wheel','drop','spark','crystal'];

// ================== АРТЕФАКТЫ ==================
const ARTIFACTS = [
    {id:'a1',icon:'🪙',name:'Погнутая монета',desc:'+10% к шансу орла'},
    {id:'a2',icon:'🎲',name:'Кости с гравировкой',desc:'+10% к шансу 6'},
    {id:'a3',icon:'🃏',name:'Золотая карта',desc:'+15% к награде Колоды'},
    {id:'a4',icon:'🎡',name:'Магнитное колесо',desc:'+10% к награде Колеса'},
    {id:'a5',icon:'🪨',name:'Тяжёлый камень',desc:'+15% к награде Падения'},
    {id:'a6',icon:'⚡',name:'Конденсатор',desc:'+15% к награде Тока'},
    {id:'a7',icon:'💎',name:'Огранённый кристалл',desc:'+15% к награде Кристалла'},
    {id:'a8',icon:'⛓️',name:'Цепь Судьбы',desc:'+5% к награде за шаг цепи'},
    {id:'a9',icon:'🔥',name:'Критический талисман',desc:'+5% к шансу крита'},
    {id:'a10',icon:'🛡️',name:'Страховой щит',desc:'+10% к сохранению цепи'},
    {id:'a11',icon:'💰',name:'Золотой магнит',desc:'+10% к доходу'},
    {id:'a12',icon:'🔮',name:'Осколочный куб',desc:'+10% к осколкам'},
    {id:'a13',icon:'✨',name:'Эссенциальный шар',desc:'+10% к эссенции'},
    {id:'a14',icon:'🌙',name:'Лунный серп',desc:'+5% к ночной награде'},
    {id:'a15',icon:'☀️',name:'Солнечный диск',desc:'+5% к дневной награде'},
    {id:'a16',icon:'🍀',name:'Клевер',desc:'+3% к шансу успеха'},
    {id:'a17',icon:'🦋',name:'Бабочка удачи',desc:'+2% к шансу крита'},
    {id:'a18',icon:'🧿',name:'Глаз судьбы',desc:'+5% к шансу редкого сундука'},
    {id:'a19',icon:'⚙️',name:'Шестерёнка времени',desc:'+5% к скорости авто-броска'},
    {id:'a20',icon:'👑',name:'Корона Архитектора',desc:'+20% ко всему доходу'}
];

// ================== ДОСТИЖЕНИЯ ==================
const ACHIEVEMENTS = [
    {id:'first_win',icon:'🎯',title:'Первый бросок',desc:'Выиграть 1 раз',check:()=>state.wins>=1,shards:1},
    {id:'wins_10',icon:'🔥',title:'Разогрев',desc:'Выиграть 10 раз',check:()=>state.wins>=10,shards:3},
    {id:'wins_100',icon:'💪',title:'Мастер',desc:'Выиграть 100 раз',check:()=>state.wins>=100,shards:10},
    {id:'wins_1000',icon:'👑',title:'Легенда',desc:'Выиграть 1000 раз',check:()=>state.wins>=1000,shards:25},
    {id:'chain_10',icon:'⛓️',title:'Цепь 10',desc:'Серия 10+',check:()=>state.maxChain>=10,shards:5},
    {id:'chain_50',icon:'⛓️',title:'Цепь 50',desc:'Серия 50+',check:()=>state.maxChain>=50,shards:15},
    {id:'money_1k',icon:'💰',title:'Первая тысяча',desc:'Накопить $1K',check:()=>state.totalMoney>=1000,shards:2},
    {id:'money_1m',icon:'💎',title:'Миллионер',desc:'Накопить $1M',check:()=>state.totalMoney>=1000000,shards:10},
    {id:'prestige_1',icon:'🔄',title:'Коллапс',desc:'Первый ребитх',check:()=>state.collapses>=1,shards:10},
    {id:'prestige_5',icon:'🌀',title:'Мастер времени',desc:'5 коллапсов',check:()=>state.collapses>=5,shards:30},
    {id:'stable_1',icon:'✅',title:'Стабилизатор',desc:'Стабилизировать 1 предмет',check:()=>state.stableItems.length>=1,shards:5},
    {id:'stable_all',icon:'🏆',title:'Архитектор',desc:'Стабилизировать все 7',check:()=>state.stableItems.length>=7,shards:50},
    {id:'easter',icon:'🥚',title:'Секрет',desc:'Найти пасхалку',check:()=>state.easterFound,shards:15},
    {id:'all_items',icon:'🌟',title:'Коллекционер',desc:'Открыть все предметы',check:()=>state.unlockedItems.length>=7,shards:20},
    {id:'artifact_5',icon:'💎',title:'Коллекция',desc:'Собрать 5 артефактов',check:()=>Object.keys(state.artifacts).length>=5,shards:10},
    {id:'artifact_20',icon:'👑',title:'Полная коллекция',desc:'Собрать 20 артефактов',check:()=>Object.keys(state.artifacts).length>=20,shards:50},
    {id:'boss_1',icon:'👹',title:'Победитель босса',desc:'Победить первого босса',check:()=>state.bossKills>=1,shards:15},
    {id:'boss_5',icon:'⚔️',title:'Гроза боссов',desc:'Победить 5 боссов',check:()=>state.bossKills>=5,shards:40}
];

// ================== НАСЛЕДИЕ ==================
const LEGACY_TALENTS = [
    {id:'l_start',name:'Начальный капитал',desc:'Старт с $10,000',baseCost:5,costMult:2.0,maxLevel:5},
    {id:'l_chance',name:'Провидение',desc:'+2% к шансу успеха',baseCost:10,costMult:2.0,maxLevel:10},
    {id:'l_crit',name:'Рок',desc:'+2% к шансу крита',baseCost:15,costMult:2.2,maxLevel:8},
    {id:'l_income',name:'Поток',desc:'+10% к доходу',baseCost:20,costMult:2.0,maxLevel:10},
    {id:'l_auto',name:'Ускорение',desc:'+5% к скорости авто-броска',baseCost:25,costMult:2.2,maxLevel:5},
    {id:'l_shard',name:'Осколочный мастер',desc:'+10% к осколкам',baseCost:30,costMult:2.0,maxLevel:5},
    {id:'l_prestige',name:'Эхо коллапса',desc:'+10% к множителю ребитха',baseCost:40,costMult:2.5,maxLevel:5},
    {id:'l_legacy',name:'Наследие',desc:'Сохранять 1 улучшение после коллапса',baseCost:50,costMult:3.0,maxLevel:1}
];

// ================== БОССЫ ==================
const BOSSES = [
    {id:'b1',name:'Хранитель Монеты',icon:'🛡️',hp:1000,reward:50000,shards:5,reqStable:1},
    {id:'b2',name:'Владыка Костей',icon:'💀',hp:5000,reward:500000,shards:15,reqStable:2},
    {id:'b3',name:'Король Колоды',icon:'👑',hp:25000,reward:5000000,shards:30,reqStable:3},
    {id:'b4',name:'Дух Колеса',icon:'👻',hp:100000,reward:50000000,shards:50,reqStable:4},
    {id:'b5',name:'Архитектор Судьбы',icon:'🌌',hp:500000,reward:500000000,shards:100,reqStable:5}
];

// ================== СОБЫТИЯ ==================
const EVENTS = [
    {id:'wind',name:'Ветер удачи',desc:'+20% к шансу успеха',mult:1.2,duration:120},
    {id:'fog',name:'Туман',desc:'-10% к шансу успеха',mult:0.9,duration:90},
    {id:'golden',name:'Золотой час',desc:'x2 к деньгам',mult:2.0,duration:180},
    {id:'luck',name:'Полоса везения',desc:'+10% к криту',mult:1.1,duration:150}
];

// ================== СОСТОЯНИЕ ==================
const defaultState = {
    money:0, totalMoney:0, shards:0, essence:0,
    currentItem:'coin', chain:0, maxChain:0, wins:0, losses:0,
    fatePower:0,
    prestigeMultiplier:1.0,
    prestigeCount:0, axioms:0, collapses:0, absolutes:0,
    easterFound:false, coinClicksAtZero:0,
    unlockedItems:['coin'], stableItems:[],
    upgrades:{}, claimedAchievements:[], artifacts:{},
    legacy:{},
    lastDailyClaim:0,
    bossKills:0, bossProgress:{},
    activeEvent:null, eventTimer:0,
    profileName:'Игрок', profileAvatar:'🎮',
    totalFlips:0, biggestWin:0,
    difficulty:'normal',
    comboTracker:0,
    settings:{ sound:true, vibrate:true, anim:true, showChance:true },
    activeBuffs:{ autoFlip:false, instantChance:0, x2income:0, plus10chance:0 }
};

let state = JSON.parse(localStorage.getItem('fateCoinSaveV13')) || JSON.parse(JSON.stringify(defaultState));
if(!state.upgrades) state.upgrades={};
if(!state.artifacts) state.artifacts={};
if(!state.legacy) state.legacy={};
if(!state.claimedAchievements) state.claimedAchievements=[];
if(!state.unlockedItems) state.unlockedItems=['coin'];
if(!state.stableItems) state.stableItems=[];
if(state.shards===undefined) state.shards=0;
if(state.essence===undefined) state.essence=0;
if(state.absolutes===undefined) state.absolutes=0;
if(state.lastDailyClaim===undefined) state.lastDailyClaim=0;
if(state.bossKills===undefined) state.bossKills=0;
if(!state.bossProgress) state.bossProgress={};
if(!state.activeBuffs) state.activeBuffs={ autoFlip:false, instantChance:0, x2income:0, plus10chance:0 };
if(state.totalFlips===undefined) state.totalFlips=0;
if(state.biggestWin===undefined) state.biggestWin=0;
if(!state.profileName) state.profileName='Игрок';
if(!state.profileAvatar) state.profileAvatar='🎮';
if(state.comboTracker===undefined) state.comboTracker=0;
if(state.prestigeMultiplier===undefined || state.prestigeMultiplier < 1) state.prestigeMultiplier = 1.0;

ITEM_ORDER.forEach(itemId=>{
    if(!state.upgrades[itemId]){ state.upgrades[itemId]={}; ITEMS[itemId].upgrades.forEach(u=>state.upgrades[itemId][u.id]=0); }
});
LEGACY_TALENTS.forEach(t=>{ if(state.legacy[t.id]===undefined) state.legacy[t.id]=0; });

// ================== ЗВУК ==================
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
function playSound(type) {
    if (!state.settings.sound) return;
    if (!audioCtx) audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === 'win') { osc.frequency.setValueAtTime(600, now); osc.frequency.exponentialRampToValueAtTime(1200, now + 0.12); gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15); osc.start(now); osc.stop(now + 0.15); }
    else if (type === 'lose') { osc.frequency.setValueAtTime(300, now); osc.frequency.exponentialRampToValueAtTime(100, now + 0.25); gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25); osc.start(now); osc.stop(now + 0.25); }
    else if (type === 'crit') { osc.type = 'triangle'; osc.frequency.setValueAtTime(800, now); osc.frequency.exponentialRampToValueAtTime(1600, now + 0.2); gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25); osc.start(now); osc.stop(now + 0.25); }
    else if (type === 'buy') { osc.frequency.setValueAtTime(500, now); gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1); osc.start(now); osc.stop(now + 0.1); }
    else if (type === 'easter') { osc.type = 'sine'; osc.frequency.setValueAtTime(400, now); osc.frequency.exponentialRampToValueAtTime(1200, now + 0.5); gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6); osc.start(now); osc.stop(now + 0.6); }
}
function vibrate(ms) { if (state.settings.vibrate && navigator.vibrate) navigator.vibrate(ms); }

// ================== ФУНКЦИИ ==================
function formatMoney(num) {
    if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return Math.floor(num).toLocaleString('ru-RU');
}
function formatDecimal(num) { if (num >= 1e3) return formatMoney(num); return (Math.round(num * 10) / 10).toLocaleString('ru-RU'); }
function showToast(msg, isWin = true) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.style.color = isWin ? '#00e676' : '#ff5252';
    toast.style.borderColor = isWin ? '#00e676' : '#ff5252';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}
function getCurrentItem() { return ITEMS[state.currentItem]; }
function getCurrentUpgrades() { return state.upgrades[state.currentItem] || {}; }
function getUpgradeCost(itemId, upg) {
    const level = (state.upgrades[itemId] && state.upgrades[itemId][upg.id]) || 0;
    return Math.floor(upg.baseCost * Math.pow(upg.costMult, level));
}

function getArtifactBonus(type) {
    let bonus = 0;
    Object.keys(state.artifacts).forEach(id => {
        const lvl = state.artifacts[id];
        if (type === 'chance' && (id === 'a1' || id === 'a16')) bonus += 10 * lvl;
        if (type === 'crit' && (id === 'a9' || id === 'a17')) bonus += 5 * lvl;
        if (type === 'income' && (id === 'a11' || id === 'a20')) bonus += 10 * lvl;
        if (type === 'shards' && id === 'a12') bonus += 10 * lvl;
        if (type === 'essence' && id === 'a13') bonus += 10 * lvl;
    });
    return 1 + bonus / 100;
}

function getSuccessChance() {
    let base = 50;
    if (state.currentItem === 'coin') { base += (getCurrentUpgrades()['c_chance'] || 0) * 2; if (state.chain >= 5) base += (getCurrentUpgrades()['c_crit'] || 0) * 1; }
    else if (state.currentItem === 'dice') base = 40 + (getCurrentUpgrades()['d_edge1'] || 0) * 2;
    else if (state.currentItem === 'deck') base = 20 + (getCurrentUpgrades()['k_ace'] || 0) * 2;
    else if (state.currentItem === 'wheel') base = 50 + (getCurrentUpgrades()['w_luck'] || 0) * 2;
    else if (state.currentItem === 'drop') base = 40 + (getCurrentUpgrades()['p_zone'] || 0) * 2;
    else if (state.currentItem === 'spark') base = 40 + (getCurrentUpgrades()['s_zone'] || 0) * 2;
    else if (state.currentItem === 'crystal') base = 33 + (getCurrentUpgrades()['cr_luck'] || 0) * 2;
    base *= getArtifactBonus('chance');
    const legacyBonus = (state.legacy['l_chance'] || 0) * 2;
    base += legacyBonus;
    if (state.activeBuffs.plus10chance > 0) base += 10;
    if (state.activeEvent) {
        const ev = EVENTS.find(e => e.id === state.activeEvent);
        if (ev) base *= ev.mult;
    }
    return Math.min(100, base);
}

function getIncomePerSecond() {
    let base = 0;
    state.unlockedItems.forEach(id => { base += ITEMS[id].income * (1 + state.unlockedItems.indexOf(id) * 0.5); });
    let mult = 1 + ((state.upgrades['coin'] && state.upgrades['coin']['c_income']) || 0) * 0.15;
    mult *= state.prestigeMultiplier;
    mult *= getArtifactBonus('income');
    const legacyIncome = 1 + (state.legacy['l_income'] || 0) * 0.10;
    mult *= legacyIncome;
    if (state.activeBuffs.x2income > 0) mult *= 2;
    if (state.activeEvent === 'golden') mult *= 2;
    return base * mult;
}

function getActionReward() {
    const item = getCurrentItem();
    let base = item.baseReward;
    let mult = state.prestigeMultiplier;
    if (state.currentItem === 'coin') { mult *= 1 + ((getCurrentUpgrades()['c_income'] || 0) * 0.1); mult *= 1 + (state.chain * 0.05 * (1 + (getCurrentUpgrades()['c_chain'] || 0) * 0.05)); }
    else if (state.currentItem === 'dice') { mult *= 1 + ((getCurrentUpgrades()['d_edge2'] || 0) * 0.15); if (state.chain >= 3) mult *= 1 + ((getCurrentUpgrades()['d_combo'] || 0) * 0.1); }
    else if (state.currentItem === 'deck') { mult *= 1 + ((getCurrentUpgrades()['k_face'] || 0) * 0.2); if (state.chain >= 4) mult *= 1 + ((getCurrentUpgrades()['k_stack'] || 0) * 0.1); }
    else if (state.currentItem === 'wheel') { mult *= 1 + ((getCurrentUpgrades()['w_mult'] || 0) * 0.15); if (state.chain >= 5) mult *= 1 + ((getCurrentUpgrades()['w_combo'] || 0) * 0.1); }
    else if (state.currentItem === 'drop') { mult *= 1 + ((getCurrentUpgrades()['p_reward'] || 0) * 0.2); if (state.chain >= 5) mult *= 1 + ((getCurrentUpgrades()['p_combo'] || 0) * 0.1); }
    else if (state.currentItem === 'spark') { mult *= 1 + ((getCurrentUpgrades()['s_reward'] || 0) * 0.2); if (state.chain >= 5) mult *= 1 + ((getCurrentUpgrades()['s_combo'] || 0) * 0.1); }
    else if (state.currentItem === 'crystal') { mult *= 1 + ((getCurrentUpgrades()['cr_reward'] || 0) * 0.2); if (state.chain >= 5) mult *= 1 + ((getCurrentUpgrades()['cr_combo'] || 0) * 0.1); }
    if (state.activeEvent === 'golden') mult *= 2;
    return base * mult;
}

// ================== РЕНДЕР ПРЕДМЕТОВ ==================
function renderItemDisplay() {
    const container = document.getElementById('itemDisplay');
    if (!container) return;
    const item = state.currentItem;
    if (item === 'coin') {
        container.innerHTML = `<div class="coin" id="coin"><div class="coin-heads" id="coinSymbol">O</div><div class="coin-label" id="coinLabel">ОРЁЛ</div></div><div class="chance-badge" id="chanceBadge">${getSuccessChance().toFixed(0)}% ШАНС</div>`;
    } else if (item === 'dice') {
        container.innerHTML = `<div class="dice" id="dice"></div><div class="chance-badge" id="chanceBadge">${getSuccessChance().toFixed(0)}% ШАНС</div>`;
        renderDicePips(Math.floor(Math.random() * 6) + 1);
    } else if (item === 'deck') {
        container.innerHTML = `<div class="playing-card" id="playingCard"><div class="card-suit">♠</div><div class="card-rank">A</div></div><div class="chance-badge" id="chanceBadge">${getSuccessChance().toFixed(0)}% ШАНС</div>`;
    } else if (item === 'wheel') {
        container.innerHTML = `<div class="wheel" id="wheel"></div><div class="chance-badge" id="chanceBadge">${getSuccessChance().toFixed(0)}% ШАНС</div>`;
    } else if (item === 'drop') {
        container.innerHTML = `<div class="drop-area" id="dropArea"><div class="drop-target"></div><div class="drop-rock" id="dropRock">🪨</div></div><div class="chance-badge" id="chanceBadge">${getSuccessChance().toFixed(0)}% ШАНС</div>`;
    } else if (item === 'spark') {
        container.innerHTML = `<div class="spark-area" id="sparkArea"><div class="spark-bar"><div class="spark-fill" id="sparkFill" style="height:0%"></div></div><div class="spark-zone"></div></div><div class="chance-badge" id="chanceBadge">${getSuccessChance().toFixed(0)}% ШАНС</div>`;
    } else if (item === 'crystal') {
        let html = `<div class="crystal-area" id="crystalArea">`;
        for (let i = 0; i < 5; i++) html += `<div class="crystal" data-idx="${i}"></div>`;
        html += `</div>`;
        container.innerHTML = html;
    }
    const itemEl = container.querySelector('.coin, .dice, .playing-card, .wheel, .drop-area, .spark-area, .crystal-area');
    if (itemEl) itemEl.addEventListener('click', handleItemClick);
}
function renderDicePips(n) {
    const dice = document.getElementById('dice');
    if (!dice) return;
    const pipPositions = { 1:[4], 2:[0,8], 3:[0,4,8], 4:[0,2,6,8], 5:[0,2,4,6,8], 6:[0,2,3,5,6,8] };
    const active = pipPositions[n] || [];
    dice.innerHTML = '';
    for (let i = 0; i < 9; i++) { const pip = document.createElement('div'); pip.className = 'pip' + (active.includes(i) ? ' on' : ''); dice.appendChild(pip); }
}

// ================== МЕХАНИКА ==================
let isActionInProgress = false;
function handleItemClick(e) {
    if (isActionInProgress) return;
    if (state.currentItem === 'crystal') {
        const idx = e.target.dataset.idx;
        if (idx === undefined) return;
        performCrystal(parseInt(idx));
    } else performAction();
}
function performAction() {
    if (isActionInProgress) return;
    isActionInProgress = true;
    const btn = document.getElementById('actionBtn'); if (btn) btn.disabled = true;
    const item = state.currentItem;
    if (item === 'coin') {
        const coin = document.getElementById('coin');
        if (coin && state.settings.anim) { coin.classList.remove('flipping'); void coin.offsetWidth; coin.classList.add('flipping'); }
        setTimeout(() => resolveCoin(), 450);
    } else if (item === 'dice') {
        const diceEl = document.getElementById('dice');
        if (diceEl && state.settings.anim) { diceEl.classList.remove('rolling'); void diceEl.offsetWidth; diceEl.classList.add('rolling'); }
        let rolls = 0;
        const iv = setInterval(() => { renderDicePips(Math.floor(Math.random() * 6) + 1); rolls++; if (rolls >= 6) { clearInterval(iv); resolveDice(); } }, 65);
    } else if (item === 'deck') {
        const card = document.getElementById('playingCard');
        if (card && state.settings.anim) { card.classList.remove('drawing'); void card.offsetWidth; card.classList.add('drawing'); }
        setTimeout(() => resolveDeck(), 400);
    } else if (item === 'wheel') {
        const wheel = document.getElementById('wheel');
        if (wheel && state.settings.anim) { wheel.classList.remove('spinning'); void wheel.offsetWidth; wheel.classList.add('spinning'); }
        setTimeout(() => resolveWheel(), 1400);
    } else if (item === 'drop') startDrop();
    else if (item === 'spark') startSpark();
    else if (item === 'crystal') { isActionInProgress = false; if (btn) btn.disabled = false; }
}
function resolveCoin() { const chance = Math.min(99, getSuccessChance()); const isWin = Math.random() * 100 <= chance; finishAction(isWin, isWin ? 'ОРЁЛ!' : 'РЕШКА...'); }
function resolveDice() {
    const chance = getSuccessChance(); let roll = Math.floor(Math.random() * 6) + 1; if (Math.random() * 100 < chance) roll = 6;
    renderDicePips(roll); const isWin = roll >= 3; let rewardMult = roll / 3;
    if (roll === 6) { finishAction(true, '🎲 ШЕСТЁРКА!', rewardMult * 2); return; }
    finishAction(isWin, `🎲 Выпало ${roll}`, rewardMult);
}
function resolveDeck() {
    const chance = getSuccessChance(); const ranks = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
    let idx = Math.floor(Math.random() * ranks.length); if (Math.random() * 100 < chance) idx = ranks.length - 1;
    const rank = ranks[idx]; const card = document.getElementById('playingCard');
    if (card) { const suit = ['♠','♥','♦','♣'][Math.floor(Math.random() * 4)]; const sEl = card.querySelector('.card-suit'); const rEl = card.querySelector('.card-rank'); if(sEl) sEl.textContent = suit; if(rEl) rEl.textContent = rank; }
    const isWin = idx >= 6; const mult = 1 + idx * 0.2;
    if (rank === 'A') { finishAction(true, '🃏 ТУЗ! ДЖЕКПОТ!', mult * 2); return; }
    finishAction(isWin, `🃏 Карта: ${rank}`, mult);
}
function resolveWheel() {
    const sectors = [1, 1, 2, 2, 5, 10]; const chance = getSuccessChance();
    let sector = sectors[Math.floor(Math.random() * sectors.length)]; if (Math.random() * 100 < chance) sector = sectors[sectors.length - 1];
    const isWin = sector >= 2; finishAction(isWin, `🎡 Сектор x${sector}`, sector);
}
let dropActive = false;
function startDrop() {
    const rock = document.getElementById('dropRock'); if (!rock) { finishAction(false, 'Ошибка'); return; }
    dropActive = true; const speed = 1.2 - (getCurrentUpgrades()['p_speed'] || 0) * 0.05;
    const zoneWidth = 40 + (getCurrentUpgrades()['p_zone'] || 0) * 4; const target = document.querySelector('.drop-target');
    if (target) target.style.width = Math.min(120, zoneWidth) + 'px';
    rock.style.transition = `top ${Math.max(0.6, speed)}s linear`; rock.style.top = '130px';
    setTimeout(() => {
        if (!dropActive) return; dropActive = false;
        const rockRect = rock.getBoundingClientRect(); const targetRect = target ? target.getBoundingClientRect() : rockRect;
        const hit = rockRect.left + rockRect.width / 2 >= targetRect.left && rockRect.left + rockRect.width / 2 <= targetRect.right;
        finishAction(hit, hit ? '🪨 Попадание!' : '🪨 Промах!', hit ? 1.5 : 0.2);
        rock.style.top = '-30px';
    }, Math.max(600, speed * 1000));
}
let sparkInterval = null; let sparkValue = 0; let sparkActive = false;
function startSpark() {
    const fill = document.getElementById('sparkFill'); if (!fill) { finishAction(false, 'Ошибка'); return; }
    sparkActive = true; sparkValue = 0; const speed = 3 + (getCurrentUpgrades()['s_speed'] || 0) * 0.2;
    sparkInterval = setInterval(() => { sparkValue += speed; if (sparkValue >= 100) sparkValue = 0; fill.style.height = sparkValue + '%'; }, 50);
    setTimeout(() => { if (!sparkActive) return; stopSpark(); }, 3000);
}
function stopSpark() {
    if (!sparkActive) return; sparkActive = false; clearInterval(sparkInterval);
    const zoneCenter = 50; const zoneHalf = 15 + (getCurrentUpgrades()['s_zone'] || 0) * 2;
    const hit = Math.abs(sparkValue - zoneCenter) <= zoneHalf;
    finishAction(hit, hit ? '⚡ Разряд!' : '⚡ Мимо!', hit ? 2 : 0.2);
}
function performCrystal(chosenIdx) {
    if (isActionInProgress) return;
    isActionInProgress = true;
    const btn = document.getElementById('actionBtn'); if (btn) btn.disabled = true;
    const correctIdx = Math.floor(Math.random() * 5);
    const chance = getSuccessChance();
    const guaranteed = Math.random() * 100 < chance;
    const isWin = guaranteed || chosenIdx === correctIdx;
    const crystals = document.querySelectorAll('.crystal');
    crystals.forEach((c, i) => {
        if (i === correctIdx) c.classList.add('correct');
        else if (i === chosenIdx && !isWin) c.classList.add('wrong');
    });
    setTimeout(() => {
        if (isWin) finishAction(true, '💎 Кристалл найден! x2', 2);
        else finishAction(false, '💎 Пустой кристалл', 0.2);
    }, 600);
}
function finishAction(isWin, msg, mult = 1) {
    isActionInProgress = false; const btn = document.getElementById('actionBtn'); if (btn) btn.disabled = false;
    state.totalFlips++;
    if (isWin) {
        state.wins++; state.chain++; if (state.chain > state.maxChain) state.maxChain = state.chain;
        let reward = getActionReward() * mult;
        const critChance = 5 + ((getCurrentUpgrades()['c_crit'] || getCurrentUpgrades()['d_crit'] || getCurrentUpgrades()['k_crit'] || getCurrentUpgrades()['w_crit'] || getCurrentUpgrades()['p_crit'] || getCurrentUpgrades()['s_crit'] || getCurrentUpgrades()['cr_crit'] || 0) * 5) + (state.legacy['l_crit'] || 0) * 2;
        if (Math.random() * 100 < critChance * getArtifactBonus('crit')) { reward *= 5; playSound('crit'); vibrate([30,30,30]); msg += ' КРИТ!'; }
        else { playSound('win'); vibrate(20); }
        state.money += reward; state.totalMoney += reward; state.fatePower += Math.floor((1 + state.chain * 0.1));
        if (reward > state.biggestWin) state.biggestWin = reward;
        showToast(`${msg} +$${formatDecimal(reward)}`, true);
    } else {
        state.losses++; const lostChain = state.chain; let saveChain = 0;
        const ins = getCurrentUpgrades()['c_ins'] || 0; if (ins > 0) saveChain = Math.floor(lostChain * 0.1 * ins);
        state.chain = saveChain; playSound('lose'); vibrate(60);
        showToast(msg, false);
    }
    checkStages(); checkAchievements(); updateUI(); saveGame();
}

// ================== СТАБИЛИЗАЦИЯ ==================
function getStageStability(itemId) {
    const item = ITEMS[itemId]; const upgrades = state.upgrades[itemId] || {};
    const totalLvl = Object.values(upgrades).reduce((a, b) => a + b, 0);
    const conditions = [
        { label: 'Шанс > 100%', done: getSuccessChance() > 100 },
        { label: `Серия ${item.reqChain}+`, done: state.maxChain >= item.reqChain },
        { label: `${item.reqUpgrades} уровней`, done: totalLvl >= item.reqUpgrades }
    ];
    const doneCount = conditions.filter(c => c.done).length;
    const percent = Math.floor((doneCount / conditions.length) * 100);
    return { conditions, percent, stable: doneCount === conditions.length };
}
function checkStages() {
    const itemId = state.currentItem; if (state.stableItems.includes(itemId)) return;
    const law = getStageStability(itemId);
    if (law.stable) {
        state.stableItems.push(itemId);
        const idx = ITEM_ORDER.indexOf(itemId); const nextId = ITEM_ORDER[idx + 1];
        if (nextId && !state.unlockedItems.includes(nextId)) {
            state.unlockedItems.push(nextId); state.currentItem = nextId; state.chain = 0; state.fatePower = 0;
            showToast(`✨ ${ITEMS[itemId].name} стабилизирован! Открыт: ${ITEMS[nextId].name}`, true);
            playSound('crit'); vibrate([50,50,100]);
        } else showToast(`🏆 ${ITEMS[itemId].name} стабилизирован!`, true);
        renderItemDisplay();
    }
}

// ================== ДОСТИЖЕНИЯ ==================
function checkAchievements() {
    ACHIEVEMENTS.forEach(ach => {
        if (!state.claimedAchievements.includes(ach.id) && ach.check()) {
            state.claimedAchievements.push(ach.id);
            state.shards += ach.shards;
            showToast(`🏆 ${ach.title}: +${ach.shards} 🔮`, true);
            playSound('crit');
        }
    });
    updateAchievementBadge();
}
function updateAchievementBadge() {
    const available = ACHIEVEMENTS.filter(a => a.check() && !state.claimedAchievements.includes(a.id)).length;
    const navItem = document.querySelector('.nav-item[data-tab="achievements"]');
    if (!navItem) return;
    let badge = navItem.querySelector('.nav-badge');
    if (available > 0) { if (!badge) { badge = document.createElement('div'); badge.className = 'nav-badge'; navItem.appendChild(badge); } badge.textContent = available; }
    else if (badge) badge.remove();
}

// ================== СУНДУКИ ==================
const CHESTS = [
    { id: 'basic', name: 'Базовый сундук', shards: 25, money: 50000, rarity: 0.3 },
    { id: 'common', name: 'Обычный сундук', shards: 30, money: 100000, rarity: 0.4 },
    { id: 'rare', name: 'Редкий сундук', shards: 50, money: 250000, rarity: 0.6 },
    { id: 'epic', name: 'Эпический сундук', shards: 100, money: 1000000, rarity: 0.8 }
];
function openChest(chest, useShards = true) {
    if (useShards) {
        if (state.shards < chest.shards) { showToast('Недостаточно осколков!', false); return; }
        state.shards -= chest.shards;
    } else {
        if (state.money < chest.money) { showToast('Недостаточно денег!', false); return; }
        state.money -= chest.money;
    }
    const roll = Math.random();
    let pool = ARTIFACTS;
    if (roll > chest.rarity) pool = ARTIFACTS.slice(0, 7);
    const art = pool[Math.floor(Math.random() * pool.length)];
    if (state.artifacts[art.id]) { state.artifacts[art.id]++; showToast(`💎 ${art.name} улучшен до ур. ${state.artifacts[art.id]}!`, true); }
    else { state.artifacts[art.id] = 1; showToast(`🎁 Получен артефакт: ${art.icon} ${art.name}!`, true); }
    playSound('crit'); vibrate([40, 40, 60]);
    checkAchievements(); updateUI(); saveGame();
}

// ================== МАГАЗИН ==================
function renderShop() {
    const list = document.getElementById('shopList'); if (!list) return; list.innerHTML = '';
    const shardsDisplay = document.getElementById('shardsDisplay');
    const fateDisplay = document.getElementById('fateDisplay');
    if (shardsDisplay) shardsDisplay.textContent = state.shards;
    if (fateDisplay) fateDisplay.textContent = state.fatePower;
    CHESTS.forEach(chest => {
        const div = document.createElement('div'); div.className = 'shop-item';
        div.innerHTML = `<div><div class="shop-item-title">${chest.name}</div><div class="shop-item-desc">Шанс редкого: ${Math.round(chest.rarity*100)}%</div></div>
        <div style="display:flex;flex-direction:column;gap:4px;">
            <button class="shop-buy-btn" ${state.shards < chest.shards ? 'disabled' : ''} onclick="buyChest('${chest.id}',true)">🔮 ${chest.shards}</button>
            <button class="shop-buy-btn" style="background:#7c4dff;color:#fff;" ${state.money < chest.money ? 'disabled' : ''} onclick="buyChest('${chest.id}',false)">$${formatMoney(chest.money)}</button>
        </div>`;
        list.appendChild(div);
    });
    const skip = document.createElement('div'); skip.className = 'shop-item';
    skip.innerHTML = `<div><div class="shop-item-title">Пропуск стабилизации</div><div class="shop-item-desc">Мгновенно стабилизировать этап</div></div>
    <button class="shop-buy-btn" ${state.shards < 150 ? 'disabled' : ''} onclick="buySkip()">🔮 150</button>`;
    list.appendChild(skip);
    const buffs = [
        { id: 'x2income', name: 'x2 Доход (5 мин)', cost: 50 },
        { id: 'plus10chance', name: '+10% Шанс (2 мин)', cost: 30 }
    ];
    buffs.forEach(b => {
        const d = document.createElement('div'); d.className = 'shop-item';
        d.innerHTML = `<div><div class="shop-item-title">${b.name}</div></div><button class="shop-buy-btn" style="background:#00e676;" ${state.fatePower < b.cost ? 'disabled' : ''} onclick="buyBuff('${b.id}',${b.cost})">⚡ ${b.cost}</button>`;
        list.appendChild(d);
    });
}
window.buyChest = function(chestId, useShards) { const chest = CHESTS.find(c => c.id === chestId); if (chest) openChest(chest, useShards); };
window.buySkip = function() {
    if (state.shards < 150) return;
    state.shards -= 150;
    const itemId = state.currentItem;
    if (!state.stableItems.includes(itemId)) state.stableItems.push(itemId);
    const idx = ITEM_ORDER.indexOf(itemId); const nextId = ITEM_ORDER[idx + 1];
    if (nextId) { if (!state.unlockedItems.includes(nextId)) state.unlockedItems.push(nextId); state.currentItem = nextId; state.chain = 0; state.fatePower = 0; }
    showToast('Этап стабилизирован!', true); updateUI(); saveGame();
};
window.buyBuff = function(id, cost) {
    if (state.fatePower < cost) return;
    state.fatePower -= cost;
    if (id === 'x2income') { state.activeBuffs.x2income = 300; showToast('x2 доход на 5 минут!', true); }
    if (id === 'plus10chance') { state.activeBuffs.plus10chance = 120; showToast('+10% шанс на 2 минуты!', true); }
    updateUI(); saveGame();
};

// ================== АРТЕФАКТЫ UI ==================
function renderArtifacts() {
    const grid = document.getElementById('artifactGrid'); if (!grid) return; grid.innerHTML = '';
    ARTIFACTS.forEach(art => {
        const lvl = state.artifacts[art.id] || 0;
        const div = document.createElement('div');
        div.className = 'artifact-item' + (lvl > 0 ? ' owned' : '');
        div.innerHTML = `<div class="artifact-icon">${art.icon}</div><div class="artifact-name">${art.name}</div><div class="artifact-desc">${art.desc}</div><div class="artifact-level">${lvl > 0 ? 'Ур. ' + lvl : 'Не получен'}</div>`;
        grid.appendChild(div);
    });
}

// ================== НАСЛЕДИЕ ==================
function renderLegacy() {
    const grid = document.getElementById('legacyGrid'); if (!grid) return; grid.innerHTML = '';
    const essenceDisplay = document.getElementById('essenceDisplay');
    if (essenceDisplay) essenceDisplay.textContent = state.essence;
    LEGACY_TALENTS.forEach(t => {
        const lvl = state.legacy[t.id] || 0;
        const cost = Math.floor(t.baseCost * Math.pow(t.costMult, lvl));
        const maxed = lvl >= t.maxLevel;
        const canBuy = state.essence >= cost && !maxed;
        const div = document.createElement('div');
        div.className = `legacy-node ${maxed ? 'max' : (lvl > 0 ? 'unlocked' : '')} ${!canBuy && !maxed ? 'locked-node' : ''}`;
        div.innerHTML = `<div class="legacy-title">${t.name}</div><div class="legacy-desc">${t.desc}</div><div class="legacy-cost">${maxed ? 'МАКС' : '✨ ' + cost} · Ур.${lvl}/${t.maxLevel}</div>`;
        div.onclick = () => buyLegacy(t);
        grid.appendChild(div);
    });
}
function buyLegacy(t) {
    const lvl = state.legacy[t.id] || 0;
    if (lvl >= t.maxLevel) return;
    const cost = Math.floor(t.baseCost * Math.pow(t.costMult, lvl));
    if (state.essence < cost) { showToast('Недостаточно эссенции!', false); return; }
    state.essence -= cost; state.legacy[t.id] = lvl + 1;
    playSound('buy'); showToast(`Талант: ${t.name} (Ур. ${lvl + 1})`, true);
    updateUI(); saveGame();
}

// ================== АБСОЛЮТ ==================
function doAbsolute() {
    if (state.collapses < 5) { showToast('Нужно 5 коллапсов!', false); return; }
    if (!confirm('Абсолют сбросит ВСЁ, кроме артефактов и наследия. Продолжить?')) return;
    const gained = Math.floor(10 + state.collapses * 2);
    state.essence += gained;
    state.absolutes++;
    state.money = 0; state.chain = 0; state.maxChain = 0; state.wins = 0; state.losses = 0;
    state.fatePower = 0; state.shards = 0; state.prestigeMultiplier = 1.0; state.axioms = 0; state.collapses = 0;
    state.currentItem = 'coin'; state.unlockedItems = ['coin']; state.stableItems = [];
    ITEM_ORDER.forEach(id => { ITEMS[id].upgrades.forEach(u => { state.upgrades[id][u.id] = 0; }); });
    showToast(`✨ Абсолют! +${gained} Эссенции`, true);
    playSound('crit'); vibrate([80,80,100]);
    renderItemDisplay(); updateUI(); saveGame();
}

// ================== ДЕРЕВО ==================
function isNodeUnlocked(itemId, upg, idx) {
    const totalLvl = Object.values(state.upgrades[itemId] || {}).reduce((a, b) => a + b, 0);
    const chainReq = upg.unlockReq || 0;
    return state.maxChain >= chainReq || totalLvl >= idx * 5;
}
function renderTree() {
    const grid = document.getElementById('treeGrid'); if (!grid) return; grid.innerHTML = '';
    const item = getCurrentItem();
    item.upgrades.forEach((upg, idx) => {
        const level = (state.upgrades[state.currentItem] && state.upgrades[state.currentItem][upg.id]) || 0;
        const cost = getUpgradeCost(state.currentItem, upg);
        const maxed = level >= upg.maxLevel;
        const unlocked = isNodeUnlocked(state.currentItem, upg, idx);
        const div = document.createElement('div');
        div.className = `round-node ${maxed ? 'max' : (level > 0 ? 'unlocked' : '')} ${!unlocked ? 'locked-node' : ''}`;
        div.innerHTML = `<div class="round-bg"></div><div class="round-content"><div class="round-title">${unlocked ? upg.name : '🔒'}</div><div class="round-level">Ур. ${level}/${upg.maxLevel}</div><div class="round-cost">${maxed ? 'МАКС' : '$' + formatMoney(cost)}</div></div>`;
        div.onclick = (e) => { e.stopPropagation(); showNodePopup(upg, idx); };
        grid.appendChild(div);
    });
    drawTreeLines();
}
function drawTreeLines() {
    const svg = document.getElementById('treeSvg');
    const grid = document.getElementById('treeGrid');
    const container = document.getElementById('treeContainer');
    if (!svg || !grid || !container) return;
    const nodes = grid.querySelectorAll('.round-node');
    const cRect = container.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);
    svg.innerHTML = '';
    for (let i = 0; i < nodes.length - 1; i++) {
        const r1 = nodes[i].getBoundingClientRect();
        const r2 = nodes[i + 1].getBoundingClientRect();
        const x1 = r1.left + r1.width / 2 - cRect.left;
        const y1 = r1.top + r1.height / 2 - cRect.top;
        const x2 = r2.left + r2.width / 2 - cRect.left;
        const y2 = r2.top + r2.height / 2 - cRect.top;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1); line.setAttribute('y1', y1);
        line.setAttribute('x2', x2); line.setAttribute('y2', y2);
        const item = getCurrentItem();
        const lvl1 = (state.upgrades[state.currentItem] && state.upgrades[state.currentItem][item.upgrades[i].id]) || 0;
        if (lvl1 > 0) line.classList.add('active');
        svg.appendChild(line);
    }
}
let currentPopupUpg = null;
function showNodePopup(upg, idx) {
    const level = (state.upgrades[state.currentItem] && state.upgrades[state.currentItem][upg.id]) || 0;
    const cost = getUpgradeCost(state.currentItem, upg);
    const maxed = level >= upg.maxLevel;
    const unlocked = isNodeUnlocked(state.currentItem, upg, idx);
    const canBuy = state.money >= cost && !maxed && unlocked;
    currentPopupUpg = upg;
    document.getElementById('nodePopupTitle').textContent = upg.name;
    document.getElementById('nodePopupDesc').textContent = unlocked ? upg.desc : 'Узел заблокирован. Нужна серия ' + (upg.unlockReq || 0) + ' или больше уровней.';
    document.getElementById('nodePopupLevel').textContent = `Уровень: ${level} / ${upg.maxLevel}`;
    document.getElementById('nodePopupCost').textContent = maxed ? 'МАКСИМУМ' : 'Стоимость: $' + formatMoney(cost);
    const btn = document.getElementById('nodePopupBuy');
    btn.disabled = !canBuy;
    btn.textContent = maxed ? 'Максимум' : (unlocked ? (state.money >= cost ? 'Купить (зажми для макс.)' : 'Недостаточно денег') : 'Заблокировано');
    document.getElementById('nodePopup').classList.add('active');
}
function buyUpgrade(upg) {
    const level = (state.upgrades[state.currentItem] && state.upgrades[state.currentItem][upg.id]) || 0;
    if (level >= upg.maxLevel) return false;
    const cost = getUpgradeCost(state.currentItem, upg);
    if (state.money < cost) return false;
    state.money -= cost;
    if (!state.upgrades[state.currentItem]) state.upgrades[state.currentItem] = {};
    state.upgrades[state.currentItem][upg.id] = level + 1;
    playSound('buy');
    checkStages(); checkAchievements(); updateUI(); saveGame();
    return true;
}

// LONG-PRESS на кнопке "Купить"
let buyHoldTimer = null;
let buyHoldInterval = null;
let buyHoldActive = false;

function startBuyHold() {
    if (!currentPopupUpg) return;
    buyHoldActive = false;
    buyHoldTimer = setTimeout(() => {
        buyHoldActive = true;
        buyHoldInterval = setInterval(() => {
            const bought = buyUpgrade(currentPopupUpg);
            if (!bought) { stopBuyHold(); updatePopupState(); }
        }, 80);
    }, 400);
}
function stopBuyHold() {
    clearTimeout(buyHoldTimer);
    clearInterval(buyHoldInterval);
    buyHoldTimer = null;
    buyHoldInterval = null;
}
function updatePopupState() {
    if (!currentPopupUpg) return;
    const level = (state.upgrades[state.currentItem] && state.upgrades[state.currentItem][currentPopupUpg.id]) || 0;
    const cost = getUpgradeCost(state.currentItem, currentPopupUpg);
    const maxed = level >= currentPopupUpg.maxLevel;
    document.getElementById('nodePopupLevel').textContent = `Уровень: ${level} / ${currentPopupUpg.maxLevel}`;
    document.getElementById('nodePopupCost').textContent = maxed ? 'МАКСИМУМ' : 'Стоимость: $' + formatMoney(cost);
    const btn = document.getElementById('nodePopupBuy');
    btn.disabled = maxed || state.money < cost;
    btn.textContent = maxed ? 'Максимум' : (state.money >= cost ? 'Купить (зажми для макс.)' : 'Недостаточно денег');
}

// ================== РЕНДЕР ЭТАПОВ ==================
function renderStages() {
    const container = document.getElementById('stagesList'); if (!container) return; container.innerHTML = '';
    ITEM_ORDER.forEach((id, idx) => {
        const item = ITEMS[id]; const unlocked = state.unlockedItems.includes(id); const active = id === state.currentItem;
        const law = getStageStability(id);
        const div = document.createElement('div');
        div.className = `card ${active ? 'active-glow' : ''} ${!unlocked ? 'locked' : ''}`;
        div.style.marginBottom = '6px';
        div.innerHTML = `<div class="card-header"><span>• ЭТАП ${idx + 1} • ${active ? 'АКТИВНАЯ ЭРА' : (unlocked ? 'ОТКРЫТО' : 'ЗАКРЫТО')}</span><span>${unlocked ? (state.stableItems.includes(id) ? '✅' : law.percent + '%') : '🔒'}</span></div>
        <div class="card-title">${item.icon} ${item.name}</div>
        <div class="card-desc">${unlocked ? item.desc : `Откроется после стабилизации «${ITEMS[ITEM_ORDER[idx-1]].name}».`}</div>
        <div class="card-footer"><span class="income-gold">+$${formatDecimal(item.income * state.prestigeMultiplier)}/с</span>
        <button class="btn-small" ${!unlocked || active ? 'disabled' : ''} onclick="switchItem('${id}')">${active ? 'Активен' : (unlocked ? 'Выбрать' : 'Закрыто')}</button></div>`;
        container.appendChild(div);
    });
}
window.switchItem = function(itemId) {
    if (!state.unlockedItems.includes(itemId)) return;
    state.currentItem = itemId; state.chain = 0; state.fatePower = 0;
    showToast(`Активен предмет: ${ITEMS[itemId].name}`, true);
    renderItemDisplay(); updateUI(); saveGame();
};

// ================== ЗАКОНЫ ==================
function renderLaws() {
    const container = document.getElementById('lawsList'); if (!container) return; container.innerHTML = '';
    const item = getCurrentItem(); const law = getStageStability(state.currentItem);
    const div = document.createElement('div'); div.className = 'law-stage-card';
    div.innerHTML = `<div class="law-stage-header"><div class="law-stage-title"><div class="law-icon">${item.icon}</div><div><div style="font-size:9px;color:#ffd700;text-transform:uppercase;">${item.name}</div><div style="font-size:14px;font-weight:bold;color:#fff;">Стабилизировать ${item.name}</div></div></div><div class="law-percent">${law.percent}%</div></div>
    <div class="law-progress-bar"><div class="law-progress-fill" style="width: ${law.percent}%;"></div></div>
    <div class="law-conditions">${law.conditions.map(c => `<div class="law-cond ${c.done ? 'done' : ''}"><div class="check">${c.done ? '✓' : ''}</div><span>${c.label}</span></div>`).join('')}</div>
    <div class="law-status ${law.stable ? 'stable' : ''}">${law.stable ? 'ЭРА СТАБИЛЬНА' : 'ЭРА НЕ СТАБИЛЬНА'}</div>`;
    container.appendChild(div);
    const rm = document.getElementById('realityMult'); if (rm) rm.textContent = 'x' + state.prestigeMultiplier.toFixed(2);
    const ps = document.getElementById('prestigeStats'); if (ps) ps.textContent = `${state.axioms} Аксиома · ${state.collapses} коллапс`;
    const prestigeBtn = document.getElementById('prestigeBtn');
    if (prestigeBtn) {
        const canCollapse = state.money >= 2500000;
        prestigeBtn.disabled = !canCollapse;
        prestigeBtn.textContent = canCollapse ? 'Схлопнуть линию времени' : 'Нужно $2,500,000';
    }
    const absBtn = document.getElementById('absBtn');
    if (absBtn) {
        absBtn.disabled = state.collapses < 5;
        absBtn.textContent = state.collapses < 5 ? `✨ Абсолют (нужно 5 коллапсов)` : '✨ Абсолют (доступен!)';
    }
}

// ================== ДОСТИЖЕНИЯ UI ==================
function renderAchievements() {
    const grid = document.getElementById('achieveGrid'); if (!grid) return; grid.innerHTML = '';
    ACHIEVEMENTS.forEach(ach => {
        const done = state.claimedAchievements.includes(ach.id);
        const div = document.createElement('div');
        div.className = `achieve-item ${done ? 'done' : ''}`;
        div.innerHTML = `<div class="achieve-icon">${ach.icon}</div><div class="achieve-info"><div class="achieve-title">${ach.title}</div><div class="achieve-desc">${ach.desc}</div></div><div class="achieve-status">${done ? '✅' : '🔮 ' + ach.shards}</div>`;
        grid.appendChild(div);
    });
}

// ================== ЕЖЕДНЕВНАЯ ==================
function renderDaily() {
    const now = Date.now();
    const cooldown = 24 * 60 * 60 * 1000;
    const timeLeft = state.lastDailyClaim + cooldown - now;
    const btn = document.getElementById('dailyBtn');
    const timerText = document.getElementById('dailyTimer');
    const rewardText = document.getElementById('dailyRewardText');
    if (!btn) return;
    const dailyReward = Math.max(1000, Math.floor(state.totalMoney * 0.05));
    if (rewardText) rewardText.textContent = '+$' + formatMoney(dailyReward);
    if (timeLeft <= 0) { btn.disabled = false; btn.textContent = 'Забрать награду'; if (timerText) timerText.textContent = 'Доступно сейчас'; }
    else { btn.disabled = true; const h = Math.floor(timeLeft / 3600000); const m = Math.floor((timeLeft % 3600000) / 60000); if (timerText) timerText.textContent = `Через ${h}ч ${m}м`; btn.textContent = 'Уже забрано'; }
}

// ================== РЕБИТХ ==================
function doPrestige() {
    if (state.money < 2500000) return;
    state.prestigeCount++; state.axioms++; state.collapses++;
    state.shards += 10;
    state.prestigeMultiplier = 1.0 + (state.axioms * 0.25);
    state.money = 0; state.chain = 0; state.maxChain = 0; state.wins = 0; state.losses = 0; state.fatePower = 0;
    state.currentItem = 'coin'; state.unlockedItems = ['coin']; state.stableItems = [];
    ITEM_ORDER.forEach(id => { ITEMS[id].upgrades.forEach(u => { state.upgrades[id][u.id] = 0; }); });
    const randomArt = ARTIFACTS[Math.floor(Math.random() * ARTIFACTS.length)];
    if (state.artifacts[randomArt.id]) { state.artifacts[randomArt.id]++; }
    else { state.artifacts[randomArt.id] = 1; }
    showToast(`🔄 Коллапс! +10 🔮, сундук: ${randomArt.icon} ${randomArt.name}`, true);
    playSound('crit'); renderItemDisplay(); updateUI(); saveGame();
}
function saveGame() { localStorage.setItem('fateCoinSaveV13', JSON.stringify(state)); }

// ================== ПАСХАЛКА ==================
function triggerEasterEgg() {
    if (state.easterFound) return;
    state.easterFound = true; state.money += 777; state.totalMoney += 777; state.fatePower += 77; state.shards += 5;
    const et = document.getElementById('easterText');
    if (et) et.innerHTML = '«Судьба любит смелых.»<br><br><b style="color:#ffd700">+$777, +77 Силы и +5 🔮!</b>';
    const eo = document.getElementById('easterOverlay'); if (eo) eo.classList.add('active');
    playSound('easter'); vibrate([50,50,100]);
    checkAchievements(); updateUI(); saveGame();
}

// ================== БОССЫ ==================
function renderBosses() {
    const area = document.getElementById('bossArea'); if (!area) return; area.innerHTML = '';
    BOSSES.forEach(boss => {
        const canFight = state.stableItems.length >= boss.reqStable;
        const killed = state.bossProgress[boss.id] === 'killed';
        const div = document.createElement('div');
        div.className = 'boss-card';
        div.innerHTML = `<div style="font-size:32px;">${boss.icon}</div>
        <div class="card-title">${boss.name}</div>
        <div class="card-desc">Нужно стабилизированных этапов: ${boss.reqStable}. Награда: $${formatMoney(boss.reward)}, 🔮 ${boss.shards}</div>
        <div class="boss-hp-bar"><div class="boss-hp-fill" style="width:${killed ? 0 : 100}%;"></div></div>
        <button class="boss-btn" ${!canFight || killed ? 'disabled' : ''} onclick="fightBoss('${boss.id}')">${killed ? 'Побеждён ✅' : (canFight ? 'Сразиться' : 'Недоступно')}</button>`;
        area.appendChild(div);
    });
}
window.fightBoss = function(bossId) {
    const boss = BOSSES.find(b => b.id === bossId);
    if (!boss) return;
    if (state.stableItems.length < boss.reqStable) { showToast('Недостаточно стабилизированных этапов!', false); return; }
    if (state.bossProgress[bossId] === 'killed') return;
    if (state.chain < 3) { showToast('Нужна серия 3+ для боя!', false); return; }
    const dmg = Math.floor(getActionReward() * state.chain * 2);
    const bossHp = (state.bossProgress[bossId + '_hp'] || boss.hp) - dmg;
    state.bossProgress[bossId + '_hp'] = Math.max(0, bossHp);
    if (bossHp <= 0) {
        state.bossProgress[bossId] = 'killed';
        state.money += boss.reward; state.totalMoney += boss.reward;
        state.shards += boss.shards;
        state.bossKills++;
        showToast(`🏆 Босс ${boss.name} побеждён! +$${formatMoney(boss.reward)}, +${boss.shards} 🔮`, true);
        playSound('crit');
    } else {
        showToast(`⚔️ Нанесено ${formatMoney(dmg)} урона. Осталось HP: ${formatMoney(bossHp)}`, true);
    }
    state.chain = 0;
    checkAchievements(); updateUI(); saveGame();
};

// ================== ПРОФИЛЬ ==================
function renderProfile() {
    const nameEl = document.getElementById('profileName'); if (nameEl) nameEl.textContent = state.profileName || 'Игрок';
    const statsEl = document.getElementById('profileStats');
    if (statsEl) statsEl.textContent = `Побед: ${state.wins} · Поражений: ${state.losses} · Коллапсов: ${state.collapses}`;
    const card = document.getElementById('statsCard');
    if (card) {
        card.innerHTML = `<div class="card-title">📊 Статистика</div>
        <div class="stat-row"><span>Всего бросков</span><span>${state.totalFlips}</span></div>
        <div class="stat-row"><span>Лучшая серия</span><span>${state.maxChain}</span></div>
        <div class="stat-row"><span>Максимальный выигрыш</span><span>$${formatMoney(state.biggestWin)}</span></div>
        <div class="stat-row"><span>Осколков собрано</span><span>${state.shards}</span></div>
        <div class="stat-row"><span>Эссенции</span><span>${state.essence}</span></div>
        <div class="stat-row"><span>Боссов побеждено</span><span>${state.bossKills}</span></div>`;
    }
}

// ================== СОБЫТИЯ ==================
let eventInterval = null;
function startEvents() {
    if (eventInterval) clearInterval(eventInterval);
    eventInterval = setInterval(() => {
        if (state.activeEvent) {
            state.eventTimer--;
            if (state.eventTimer <= 0) { state.activeEvent = null; state.eventTimer = 0; }
            updateEventBanner();
        } else if (Math.random() < 0.02) {
            const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
            state.activeEvent = ev.id;
            state.eventTimer = ev.duration;
            updateEventBanner();
            showToast(`🌤️ Событие: ${ev.name}!`, true);
        }
    }, 10000);
}
function updateEventBanner() {
    const banner = document.getElementById('eventBanner');
    const text = document.getElementById('eventText');
    const timer = document.getElementById('eventTimer');
    if (!banner) return;
    if (state.activeEvent) {
        const ev = EVENTS.find(e => e.id === state.activeEvent);
        if (ev) {
            banner.style.display = 'flex';
            text.textContent = `${ev.name}: ${ev.desc}`;
            const m = Math.floor(state.eventTimer / 60);
            const s = state.eventTimer % 60;
            timer.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
        }
    } else banner.style.display = 'none';
}

// ================== UI ==================
function updateUI() {
    const moneyDisplay = document.getElementById('moneyDisplay'); if (moneyDisplay) moneyDisplay.textContent = '$' + formatMoney(state.money);
    const ips = getIncomePerSecond();
    const incomeDisplay = document.getElementById('incomeDisplay'); if (incomeDisplay) incomeDisplay.textContent = '+$' + formatDecimal(ips) + '/с';
    const item = getCurrentItem();
    const stageIcon = document.getElementById('stageIcon'); if (stageIcon) stageIcon.textContent = item.icon;
    const stageName = document.getElementById('stageName'); if (stageName) stageName.textContent = `Этап ${ITEM_ORDER.indexOf(state.currentItem) + 1}: ${item.name}`;
    const stageTitle = document.getElementById('stageTitle'); if (stageTitle) stageTitle.textContent = item.name;
    const stageDesc = document.getElementById('stageDesc'); if (stageDesc) stageDesc.textContent = item.desc;
    const law = getStageStability(state.currentItem);
    const stageProgress = document.getElementById('stageProgress'); if (stageProgress) stageProgress.textContent = `${law.percent}%`;
    const stageIncome = document.getElementById('stageIncome'); if (stageIncome) stageIncome.textContent = '+$' + formatDecimal(item.income * state.prestigeMultiplier) + '/с';
    const actionReward = document.getElementById('actionReward'); if (actionReward) actionReward.textContent = `Награда: $${formatDecimal(getActionReward())}`;
    const chainCount = document.getElementById('chainCount'); if (chainCount) chainCount.textContent = state.chain;
    const flipStats = document.getElementById('flipStats'); if (flipStats) flipStats.textContent = `Побед: ${state.wins} | Поражений: ${state.losses}`;
    const fatePower = document.getElementById('fatePower'); if (fatePower) fatePower.textContent = state.fatePower;
    const fateBar = document.getElementById('fateBar'); if (fateBar) fateBar.style.width = Math.min(100, (state.chain / 10) * 100) + '%';
    const insuranceText = document.getElementById('insuranceText'); if (insuranceText) insuranceText.textContent = (getCurrentUpgrades()['c_ins'] || 0) > 0 ? `Ур. ${getCurrentUpgrades()['c_ins']}` : 'Нет';
    const treeIncome = document.getElementById('treeIncome'); if (treeIncome) treeIncome.textContent = '+$' + formatDecimal(ips) + '/с';
    const treeTitle = document.getElementById('treeTitle'); if (treeTitle) treeTitle.textContent = `Древо: ${item.name}`;
    renderTree(); renderStages(); renderLaws(); renderAchievements(); renderDaily(); renderShop(); renderArtifacts(); renderLegacy(); renderBosses(); renderProfile(); renderItemDisplay(); updateEventBanner();
    const soundSwitch = document.getElementById('soundSwitch'); if (soundSwitch) soundSwitch.classList.toggle('on', state.settings.sound);
    const vibrateSwitch = document.getElementById('vibrateSwitch'); if (vibrateSwitch) vibrateSwitch.classList.toggle('on', state.settings.vibrate);
    const animSwitch = document.getElementById('animSwitch'); if (animSwitch) animSwitch.classList.toggle('on', state.settings.anim);
    const chanceSwitch = document.getElementById('chanceSwitch'); if (chanceSwitch) chanceSwitch.classList.toggle('on', state.settings.showChance);
    updateAchievementBadge();
}

// ================== АДМИНКА ==================
let secretClicks = 0, secretTimer = null;
const secretTrigger = document.getElementById('secretTrigger');
if (secretTrigger) {
    secretTrigger.addEventListener('click', () => {
        secretClicks++; clearTimeout(secretTimer);
        if (secretClicks >= 5) { secretClicks = 0; const ao = document.getElementById('adminOverlay'); if (ao) ao.classList.add('active'); }
        else secretTimer = setTimeout(() => secretClicks = 0, 1500);
    });
}
const adminCloseBtn = document.getElementById('adminCloseBtn');
if (adminCloseBtn) adminCloseBtn.addEventListener('click', () => { document.getElementById('adminOverlay').classList.remove('active'); });
const adminLoginBtn = document.getElementById('adminLoginBtn');
if (adminLoginBtn) adminLoginBtn.addEventListener('click', () => {
    const pass = document.getElementById('adminPassword');
    if (pass && pass.value === '12312') {
        document.getElementById('adminLogin').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        showToast('Доступ разрешён', true);
    } else showToast('Неверный пароль!', false);
});
const adminExitBtn = document.getElementById('adminExitBtn');
if (adminExitBtn) adminExitBtn.addEventListener('click', () => {
    document.getElementById('adminOverlay').classList.remove('active');
    document.getElementById('adminLogin').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    const pass = document.getElementById('adminPassword'); if (pass) pass.value = '';
});
const adminMoneyBtn = document.getElementById('adminMoneyBtn');
if (adminMoneyBtn) adminMoneyBtn.addEventListener('click', () => { state.money += 1000000; state.totalMoney += 1000000; showToast('+$1,000,000', true); checkAchievements(); updateUI(); saveGame(); });
const adminShardsBtn = document.getElementById('adminShardsBtn');
if (adminShardsBtn) adminShardsBtn.addEventListener('click', () => { state.shards += 100; showToast('+100 🔮', true); updateUI(); saveGame(); });
const adminEssenceBtn = document.getElementById('adminEssenceBtn');
if (adminEssenceBtn) adminEssenceBtn.addEventListener('click', () => { state.essence += 10; showToast('+10 ✨', true); updateUI(); saveGame(); });
const adminStageBtn = document.getElementById('adminStageBtn');
if (adminStageBtn) adminStageBtn.addEventListener('click', () => { state.unlockedItems = [...ITEM_ORDER]; state.currentItem = 'crystal'; checkAchievements(); showToast('Все предметы открыты', true); renderItemDisplay(); updateUI(); saveGame(); });
const adminMaxUpgradesBtn = document.getElementById('adminMaxUpgradesBtn');
if (adminMaxUpgradesBtn) adminMaxUpgradesBtn.addEventListener('click', () => { const item = getCurrentItem(); item.upgrades.forEach(u => { state.upgrades[state.currentItem][u.id] = u.maxLevel; }); checkStages(); checkAchievements(); showToast('Улучшения максимальны', true); updateUI(); saveGame(); });
const adminStabilizeBtn = document.getElementById('adminStabilizeBtn');
if (adminStabilizeBtn) adminStabilizeBtn.addEventListener('click', () => {
    const itemId = state.currentItem;
    if (!state.stableItems.includes(itemId)) state.stableItems.push(itemId);
    const idx = ITEM_ORDER.indexOf(itemId); const nextId = ITEM_ORDER[idx + 1];
    if (nextId) { if (!state.unlockedItems.includes(nextId)) state.unlockedItems.push(nextId); state.currentItem = nextId; state.chain = 0; state.fatePower = 0; showToast(`Стабилизирован! Открыт: ${ITEMS[nextId].name}`, true); }
    else showToast('Все этапы уже открыты', true);
    checkAchievements(); renderItemDisplay(); updateUI(); saveGame();
});
const adminAutoBtn = document.getElementById('adminAutoBtn');
if (adminAutoBtn) adminAutoBtn.addEventListener('click', () => { state.activeBuffs.autoFlip = !state.activeBuffs.autoFlip; showToast('Авто-бросок: ' + (state.activeBuffs.autoFlip ? 'ВКЛ' : 'ВЫКЛ'), true); updateUI(); saveGame(); });
const adminPuzzleBtn = document.getElementById('adminPuzzleBtn');
if (adminPuzzleBtn) adminPuzzleBtn.addEventListener('click', () => { triggerEasterEgg(); document.getElementById('adminOverlay').classList.remove('active'); });
const adminResetBtn = document.getElementById('adminResetBtn');
if (adminResetBtn) adminResetBtn.addEventListener('click', () => {
    if (confirm('Сбросить весь прогресс?')) {
        state = JSON.parse(JSON.stringify(defaultState));
        ITEM_ORDER.forEach(itemId => { if (!state.upgrades[itemId]) state.upgrades[itemId] = {}; ITEMS[itemId].upgrades.forEach(u => state.upgrades[itemId][u.id] = 0); });
        renderItemDisplay(); updateUI(); saveGame(); showToast('Прогресс сброшен', true);
    }
});

// Функция установки точного числа (для админки)
window.adminSet = function(type) {
    const inputId = 'adminSet' + type.charAt(0).toUpperCase() + type.slice(1);
    const el = document.getElementById(inputId);
    if (!el) return;
    const val = parseFloat(el.value);
    if (isNaN(val) || val < 0) { showToast('Введи число!', false); return; }
    state[type] = val;
    if (type === 'money') state.totalMoney = Math.max(state.totalMoney, val);
    showToast(`${type} = ${formatMoney(val)}`, true);
    checkAchievements(); updateUI(); saveGame();
    el.value = '';
};

// ================== НАСТРОЙКИ ==================
function bindSwitch(id, key) {
    const el = document.getElementById(id); if (!el) return;
    el.addEventListener('click', () => {
        state.settings[key] = !state.settings[key];
        updateUI(); saveGame(); playSound('buy');
    });
}
bindSwitch('soundSwitch', 'sound');
bindSwitch('vibrateSwitch', 'vibrate');
bindSwitch('animSwitch', 'anim');
bindSwitch('chanceSwitch', 'showChance');

const exportBtn = document.getElementById('exportBtn');
if (exportBtn) exportBtn.addEventListener('click', () => {
    const data = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
    navigator.clipboard.writeText(data).then(() => showToast('Сохранение скопировано!', true)).catch(() => prompt('Скопируйте сохранение:', data));
});
const importBtn = document.getElementById('importBtn');
if (importBtn) importBtn.addEventListener('click', () => {
    const data = prompt('Вставьте сохранение:');
    if (!data) return;
    try {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(data))));
        if (decoded && decoded.unlockedItems) { state = decoded; renderItemDisplay(); updateUI(); saveGame(); showToast('Сохранение загружено!', true); }
        else showToast('Неверный формат', false);
    } catch (e) { showToast('Ошибка декодирования', false); }
});
const resetBtn = document.getElementById('resetBtn');
if (resetBtn) resetBtn.addEventListener('click', () => {
    if (confirm('Сбросить весь прогресс?')) {
        state = JSON.parse(JSON.stringify(defaultState));
        ITEM_ORDER.forEach(itemId => { if (!state.upgrades[itemId]) state.upgrades[itemId] = {}; ITEMS[itemId].upgrades.forEach(u => state.upgrades[itemId][u.id] = 0); });
        renderItemDisplay(); updateUI(); saveGame(); showToast('Прогресс сброшен', true);
    }
});
const dailyBtn = document.getElementById('dailyBtn');
if (dailyBtn) dailyBtn.addEventListener('click', () => {
    const now = Date.now();
    const cooldown = 24 * 60 * 60 * 1000;
    if (now - state.lastDailyClaim < cooldown) return;
    const dailyReward = Math.max(1000, Math.floor(state.totalMoney * 0.05));
    state.money += dailyReward; state.totalMoney += dailyReward; state.lastDailyClaim = now;
    playSound('crit'); showToast(`🎁 Ежедневная награда: +$${formatMoney(dailyReward)}`, true); updateUI(); saveGame();
});
const easterCloseBtn = document.getElementById('easterCloseBtn');
if (easterCloseBtn) easterCloseBtn.addEventListener('click', () => { document.getElementById('easterOverlay').classList.remove('active'); });

// Попап узла — обработчики
const nodePopupClose = document.getElementById('nodePopupClose');
if (nodePopupClose) nodePopupClose.addEventListener('click', () => { document.getElementById('nodePopup').classList.remove('active'); });
const nodePopupBuy = document.getElementById('nodePopupBuy');
if (nodePopupBuy) {
    nodePopupBuy.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (nodePopupBuy.disabled) return;
        startBuyHold();
    });
    nodePopupBuy.addEventListener('pointerup', () => {
        if (buyHoldActive) { stopBuyHold(); buyHoldActive = false; updatePopupState(); }
        else {
            stopBuyHold();
            if (currentPopupUpg) { buyUpgrade(currentPopupUpg); updatePopupState(); }
        }
    });
    nodePopupBuy.addEventListener('pointerleave', () => { stopBuyHold(); });
    nodePopupBuy.addEventListener('pointercancel', () => { stopBuyHold(); });
}

// ================== ИНИЦИАЛИЗАЦИЯ ==================
function init() {
    updateUI();
    const actionBtn = document.getElementById('actionBtn');
    if (actionBtn) actionBtn.addEventListener('click', performAction);
    const prestigeBtn = document.getElementById('prestigeBtn');
    if (prestigeBtn) prestigeBtn.addEventListener('click', doPrestige);
    const absBtn = document.getElementById('absBtn');
    if (absBtn) absBtn.addEventListener('click', doAbsolute);
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            const tab = item.dataset.tab;
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            const tabEl = document.getElementById(`tab-${tab}`);
            if (tabEl) tabEl.classList.add('active');
            if (tab === 'tree') setTimeout(drawTreeLines, 50);
        });
    });
    const coinObserver = setInterval(() => {
        const coin = document.getElementById('coin');
        if (coin && !coin.dataset.easterBound) {
            coin.dataset.easterBound = 'true';
            coin.addEventListener('click', () => {
                if (state.chain === 0 && !state.easterFound) {
                    state.coinClicksAtZero++;
                    if (state.coinClicksAtZero >= 10) { state.coinClicksAtZero = 0; triggerEasterEgg(); }
                }
            });
        }
    }, 500);
    let autoTimer = 0;
    setInterval(() => {
        const ips = getIncomePerSecond();
        if (ips > 0) { state.money += ips / 10; state.totalMoney += ips / 10; updateUI(); }
        if (state.activeBuffs.autoFlip && !isActionInProgress) {
            autoTimer += 100;
            const autoSpeed = 3000 - (state.legacy['l_auto'] || 0) * 150;
            if (autoTimer >= autoSpeed) { autoTimer = 0; performAction(); }
        }
        if (state.activeBuffs.x2income > 0) state.activeBuffs.x2income -= 0.1;
        if (state.activeBuffs.plus10chance > 0) state.activeBuffs.plus10chance -= 0.1;
    }, 100);
    setInterval(() => renderDaily(), 60000);
    startEvents();
    window.addEventListener('resize', () => setTimeout(drawTreeLines, 100));
}

init();
document.addEventListener('contextmenu', e => e.preventDefault());