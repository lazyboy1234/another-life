/**
 * @file fame.js — Fame / Celebrity system for Another Life
 * @description Full fame simulation: fame meter (0-100), tiers, scandals, brand deals,
 * paparazzi encounters, social media, charity, OnlyFans, cancel culture, stalkers,
 * restraining orders, retirement from public life, and comeback mechanics.
 * Exports a zustand slice factory (createFameSlice) plus static data tables.
 *
 * Usage: merge into the root store via `...createFameSlice(set, get)`
 *
 * ─── State Keys ──────────────────────────────────────────────────────────────
 * @property {number} fame - 0-100, the fame meter
 * @property {string|null} fameTier - Current tier id or null
 * @property {string|null} fameSource - What made the character famous (career id, 'social_media', 'royal')
 * @property {boolean} fameBarVisible - Whether the fame bar is shown in UI
 * @property {object} socialMedia - {platform: {followers, verified, suspended, monthlyIncome}}
 * @property {object|null} onlyfans - {subscribers, subFee, monthlyIncome, wishlistValue}
 * @property {number} fameDecayRate - Annual passive decay (2-8 depending on tier/activity)
 * @property {object[]} activeScandals - Array of {id, type, severity, yearStarted}
 * @property {object[]} brandDeals - Array of active brand deal contracts
 * @property {object[]} restrainingOrders - Array of {targetName, yearsRemaining}
 * @property {boolean} hasStalker - Whether a stalker event is active
 * @property {number} criticsAnger - 0-100, for royals / repeated controversy
 * @property {number} comebackAttempts - Times character tried to regain fame after losing it
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function postOnSocialMedia(platform) → {ok, outcome, title, emoji}
 * @function doTalkShow() → {ok, outcome, title, emoji}
 * @function doCommercial(tier) → {ok, outcome, title, emoji}
 * @function doPhotoShoot(exposure) → {ok, outcome, title, emoji}
 * @function handlePaparazzi(response) → {ok, outcome, title, emoji}
 * @function handleScandal(scandalId, response) → {ok, outcome, title, emoji}
 * @function doCharity(amount) → {ok, outcome, title, emoji}
 * @function startOnlyFans(subFee) → {ok, outcome, title, emoji}
 * @function collectOnlyFansTips() → {ok, outcome, title, emoji}
 * @function promoteProduct(platform) → {ok, outcome, title, emoji}
 * @function handleStalker(response) → {ok, outcome, title, emoji}
 * @function fileRestrainingOrder(targetName) → {ok, outcome, title, emoji}
 * @function attemptComeback(method) → {ok, outcome, title, emoji}
 * @function retireFromPublicLife() → {ok, outcome, title, emoji}
 * @function fameAnnualTick() → void (called by ageUp)
 *
 * @author Another Life
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function rand(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

function chance(p) {
  return Math.random() < p;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

/** @type {{id: string, label: string, minFame: number, emoji: string, decayRate: number, dealMultiplier: number}[]} */
export const FAME_TIERS = [
  { id: 'unknown', label: 'Unknown', minFame: 0, emoji: '👤', decayRate: 0, dealMultiplier: 0 },
  { id: 'local', label: 'Locally Known', minFame: 10, emoji: '📍', decayRate: 2, dealMultiplier: 0.5 },
  { id: 'rising', label: 'Rising Star', minFame: 25, emoji: '⭐', decayRate: 3, dealMultiplier: 1.0 },
  { id: 'famous', label: 'Famous', minFame: 50, emoji: '🌟', decayRate: 4, dealMultiplier: 1.5 },
  { id: 'a_list', label: 'A-List Celebrity', minFame: 75, emoji: '💫', decayRate: 5, dealMultiplier: 2.5 },
  { id: 'icon', label: 'Cultural Icon', minFame: 90, emoji: '👑', decayRate: 6, dealMultiplier: 4.0 },
];

/** @type {{id: string, label: string, emoji: string, fameLoss: number, recoveryDifficulty: number}[]} */
export const SCANDAL_TYPES = [
  { id: 'nude_leak', label: 'Nude Photo Leak', emoji: '📸', fameLoss: 5, recoveryDifficulty: 0.3 },
  { id: 'dui', label: 'DUI Arrest', emoji: '🚔', fameLoss: 10, recoveryDifficulty: 0.4 },
  { id: 'affair', label: 'Affair Exposed', emoji: '💔', fameLoss: 12, recoveryDifficulty: 0.5 },
  { id: 'fraud', label: 'Financial Fraud', emoji: '💸', fameLoss: 20, recoveryDifficulty: 0.7 },
  { id: 'assault', label: 'Assault Allegation', emoji: '👊', fameLoss: 25, recoveryDifficulty: 0.8 },
  { id: 'racist_remarks', label: 'Racist Remarks Surface', emoji: '🤬', fameLoss: 30, recoveryDifficulty: 0.85 },
  { id: 'tax_evasion', label: 'Tax Evasion', emoji: '🏦', fameLoss: 15, recoveryDifficulty: 0.5 },
  { id: 'drug_bust', label: 'Drug Bust', emoji: '💊', fameLoss: 18, recoveryDifficulty: 0.6 },
  { id: 'plagiarism', label: 'Plagiarism Exposed', emoji: '📝', fameLoss: 8, recoveryDifficulty: 0.35 },
  { id: 'meltdown', label: 'Public Meltdown', emoji: '🤯', fameLoss: 10, recoveryDifficulty: 0.4 },
];

/** @type {{id: string, label: string, emoji: string, minFame: number, tier: string, basePay: number, fameBoost: number, riskOfBackfire: number}[]} */
export const BRAND_DEALS = [
  { id: 'local_ad', label: 'Local TV Ad', emoji: '📺', minFame: 10, tier: 'local', basePay: 5000, fameBoost: 1, riskOfBackfire: 0.05 },
  { id: 'regional_commercial', label: 'Regional Commercial', emoji: '🎬', minFame: 25, tier: 'regional', basePay: 25000, fameBoost: 2, riskOfBackfire: 0.1 },
  { id: 'national_commercial', label: 'National Commercial', emoji: '🌐', minFame: 50, tier: 'national', basePay: 75000, fameBoost: 4, riskOfBackfire: 0.15 },
  { id: 'international_campaign', label: 'International Campaign', emoji: '🌍', minFame: 75, tier: 'international', basePay: 200000, fameBoost: 6, riskOfBackfire: 0.1 },
  { id: 'luxury_endorsement', label: 'Luxury Brand Endorsement', emoji: '💎', minFame: 80, tier: 'luxury', basePay: 500000, fameBoost: 5, riskOfBackfire: 0.08 },
  { id: 'fast_food_deal', label: 'Fast Food Partnership', emoji: '🍔', minFame: 40, tier: 'national', basePay: 100000, fameBoost: 3, riskOfBackfire: 0.2 },
  { id: 'fitness_brand', label: 'Fitness Brand Deal', emoji: '💪', minFame: 30, tier: 'regional', basePay: 40000, fameBoost: 2, riskOfBackfire: 0.12 },
  { id: 'tech_sponsor', label: 'Tech Company Sponsor', emoji: '📱', minFame: 50, tier: 'national', basePay: 150000, fameBoost: 3, riskOfBackfire: 0.1 },
  { id: 'fragrance_line', label: 'Signature Fragrance', emoji: '🌹', minFame: 70, tier: 'international', basePay: 350000, fameBoost: 5, riskOfBackfire: 0.08 },
  { id: 'alcohol_brand', label: 'Alcohol Brand Deal', emoji: '🥃', minFame: 45, tier: 'national', basePay: 120000, fameBoost: 2, riskOfBackfire: 0.18 },
];

const SOCIAL_PLATFORMS = [
  { id: 'instagram', label: 'Instagram', emoji: '📷', monetizable: false, canBuyFollowers: true },
  { id: 'tiktok', label: 'TikTok', emoji: '🎵', monetizable: false, canBuyFollowers: true },
  { id: 'youtube', label: 'YouTube', emoji: '▶️', monetizable: true, canBuyFollowers: true },
  { id: 'twitter', label: 'Twitter', emoji: '🐦', monetizable: false, canBuyFollowers: true },
  { id: 'twitch', label: 'Twitch', emoji: '🎮', monetizable: true, canBuyFollowers: false },
  { id: 'facebook', label: 'Facebook', emoji: '👍', monetizable: false, canBuyFollowers: false },
];

const ONLYFANS_CONTENT_TYPES = [
  'fitness_video', 'fashion_video', 'tutorial', 'motivational',
  'sensual_asmr', 'thirst_trap', 'foot_video', 'date_simulation',
];

const PAPARAZZI_RESPONSES = ['pose', 'ignore', 'hide', 'attack'];

const PHOTO_SHOOT_TYPES = [
  { id: 'clothed', label: 'Clothed Editorial', pay: 5000, scandalRisk: 0, fameBoost: 1 },
  { id: 'swimsuit', label: 'Swimsuit Spread', pay: 15000, scandalRisk: 0.05, fameBoost: 2 },
  { id: 'topless', label: 'Topless Shoot', pay: 40000, scandalRisk: 0.15, fameBoost: 3 },
  { id: 'nude', label: 'Nude Shoot', pay: 80000, scandalRisk: 0.3, fameBoost: 4 },
  { id: 'centrefold', label: 'Nude Centrefold', pay: 150000, scandalRisk: 0.45, fameBoost: 6 },
];

const COMEBACK_METHODS = ['viral_post', 'new_project', 'bestseller', 'date_famous', 'reality_show'];

const CELEBRITY_NAMES = [
  'Jade Moreno', 'Tyson Blake', 'Aria Fontaine', 'Dex Calloway',
  'Luna Voss', 'Kai Nakamura', 'Sienna Drake', 'Malik Reeves',
  'Zara Chen', 'Remy Ashford', 'Nova Sinclair', 'Jett Okafor',
];


// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the fame zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {object} Slice state + actions
 */
export function createFameSlice(set, get) {
  return {
    // ─── Fame State ──────────────────────────────────────────────────────────
    fame: 0,
    fameTier: null,
    fameSource: null,
    fameBarVisible: false,
    socialMedia: {},
    onlyfans: null,
    fameDecayRate: 3,
    activeScandals: [],
    brandDeals: [],
    restrainingOrders: [],
    hasStalker: false,
    criticsAnger: 0,
    comebackAttempts: 0,

    // ─── Actions ─────────────────────────────────────────────────────────────

    /**
     * Post on a social media platform to gain followers and fame.
     * @param {string} platform - Platform id
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    postOnSocialMedia: (platform) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.age < 13) return { ok: false, reason: 'Must be at least 13 for social media.' };

      const plat = SOCIAL_PLATFORMS.find((p) => p.id === platform);
      if (!plat) return { ok: false, reason: 'Unknown platform.' };

      const current = state.socialMedia[platform] || { followers: 0, verified: false, suspended: false, monthlyIncome: 0 };
      if (current.suspended) return { ok: false, reason: `Your ${plat.label} account is suspended.` };

      const isFamous = state.fame >= 10;
      const viral = chance(isFamous ? 0.15 : 0.03);
      let followerGain = isFamous ? rand(500, 5000) : rand(10, 200);
      let fameGain = 0;

      if (viral) {
        followerGain *= rand(5, 20);
        fameGain = isFamous ? rand(2, 5) : rand(5, 15);
      } else if (isFamous) {
        fameGain = rand(0, 2);
      }

      if (!isFamous && state.fameBarVisible && !viral) {
        followerGain = -rand(50, 300);
        fameGain = 0;
      }

      const newFollowers = Math.max(0, current.followers + followerGain);
      const newFame = clamp(state.fame + fameGain);
      const newSocial = { ...state.socialMedia, [platform]: { ...current, followers: newFollowers } };

      const becameFamous = !state.fameBarVisible && newFame >= 10;

      set({
        fame: newFame,
        fameBarVisible: state.fameBarVisible || becameFamous,
        fameSource: becameFamous ? 'social_media' : state.fameSource,
        fameTier: getTierForFame(newFame),
        socialMedia: newSocial,
      });

      if (viral) {
        return { ok: true, outcome: `Your ${plat.label} post went VIRAL! +${followerGain.toLocaleString()} followers.`, title: 'Viral Post!', emoji: '🔥' };
      }
      if (followerGain < 0) {
        return { ok: true, outcome: `You posted on ${plat.label} but lost ${Math.abs(followerGain)} followers. Fame has faded.`, title: 'Lost Followers', emoji: '📉' };
      }
      return { ok: true, outcome: `Posted on ${plat.label}. +${followerGain.toLocaleString()} followers.`, title: 'Posted', emoji: plat.emoji };
    },

    /**
     * Appear on a talk show for fame boost or embarrassment.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    doTalkShow: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.fame < 15) return { ok: false, reason: 'Not famous enough for talk show invitations.' };

      const outcomes = [
        { weight: 0.3, result: 'great', fameChange: rand(3, 8), happChange: rand(3, 6), msg: 'You killed it on the talk show! The audience loved you.' },
        { weight: 0.4, result: 'okay', fameChange: rand(0, 2), happChange: rand(0, 2), msg: 'Your talk show appearance was fine. Nothing memorable.' },
        { weight: 0.3, result: 'bad', fameChange: -rand(2, 6), happChange: -rand(3, 8), msg: 'You embarrassed yourself on live TV. Cringe clips are circulating.' },
      ];

      const roll = Math.random();
      let cumulative = 0;
      let chosen = outcomes[1];
      for (const o of outcomes) {
        cumulative += o.weight;
        if (roll <= cumulative) { chosen = o; break; }
      }

      const newFame = clamp(state.fame + chosen.fameChange);
      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + chosen.happChange) },
      });
      return { ok: true, outcome: chosen.msg, title: 'Talk Show', emoji: '🎤' };
    },

    /**
     * Accept a commercial / brand deal.
     * @param {string} dealId - Brand deal id
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    doCommercial: (dealId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };

      const deal = BRAND_DEALS.find((d) => d.id === dealId);
      if (!deal) return { ok: false, reason: 'Unknown brand deal.' };
      if (state.fame < deal.minFame) return { ok: false, reason: `Need at least ${deal.minFame}% fame for this deal.` };

      const tierData = FAME_TIERS.find((t) => t.id === state.fameTier) || FAME_TIERS[0];
      const pay = Math.round(deal.basePay * tierData.dealMultiplier);
      const backfired = chance(deal.riskOfBackfire);

      let fameChange = deal.fameBoost;
      let msg = `You filmed a ${deal.label} and earned $${pay.toLocaleString()}.`;

      if (backfired) {
        fameChange = -rand(2, 5);
        msg = `Your ${deal.label} was poorly received. Followers are mocking you.`;
      }

      const newFame = clamp(state.fame + fameChange);
      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        money: Math.round((state.money || 0) + pay),
        brandDeals: [...state.brandDeals, { id: uid(), dealId: deal.id, pay, year: state.age }],
      });
      return { ok: true, outcome: msg, title: backfired ? 'Deal Backfired' : 'Brand Deal', emoji: backfired ? '😬' : deal.emoji };
    },

    /**
     * Do a magazine photo shoot with varying exposure levels.
     * @param {string} exposure - One of: clothed, swimsuit, topless, nude, centrefold
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    doPhotoShoot: (exposure) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.fame < 15) return { ok: false, reason: 'Not famous enough for magazine offers.' };

      const shoot = PHOTO_SHOOT_TYPES.find((s) => s.id === exposure);
      if (!shoot) return { ok: false, reason: 'Unknown shoot type.' };

      const pay = shoot.pay;
      const scandalTriggered = chance(shoot.scandalRisk);
      const fameGain = shoot.fameBoost;
      const newFame = clamp(state.fame + fameGain);

      let newScandals = state.activeScandals;
      let msg = `You did a ${shoot.label} for $${pay.toLocaleString()}. Fame boosted.`;

      if (scandalTriggered) {
        const scandal = { id: uid(), type: 'nude_leak', severity: shoot.scandalRisk * 100, yearStarted: state.age };
        newScandals = [...state.activeScandals, scandal];
        msg = `Your ${shoot.label} caused a scandal! The photos leaked beyond the magazine.`;
      }

      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        money: Math.round((state.money || 0) + pay),
        activeScandals: newScandals,
      });
      return { ok: true, outcome: msg, title: scandalTriggered ? 'Photo Scandal' : 'Photo Shoot', emoji: scandalTriggered ? '😱' : '📸' };
    },

    /**
     * Handle a paparazzi encounter.
     * @param {string} response - One of: pose, ignore, hide, attack
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    handlePaparazzi: (response) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!PAPARAZZI_RESPONSES.includes(response)) return { ok: false, reason: 'Invalid response.' };

      const outcomes = {
        pose: { good: 'Great photos! Positive press coverage.', bad: 'The photos came out terrible. Tabloids are roasting you.', goodChance: 0.6, fameGood: rand(1, 4), fameBad: -rand(1, 3) },
        ignore: { good: 'You walked past coolly. Mysterious vibes.', bad: 'They got unflattering shots of you looking annoyed.', goodChance: 0.5, fameGood: rand(0, 2), fameBad: -rand(0, 2) },
        hide: { good: 'You slipped away unnoticed.', bad: 'Photos of you hiding your face look guilty. What are you hiding?', goodChance: 0.4, fameGood: 0, fameBad: -rand(1, 3) },
        attack: { good: 'You smashed their camera. Badass reputation boost.', bad: 'You attacked a photographer. Assault charges pending.', goodChance: 0.2, fameGood: rand(2, 5), fameBad: -rand(5, 10) },
      };

      const o = outcomes[response];
      const isGood = chance(o.goodChance);
      const fameChange = isGood ? o.fameGood : o.fameBad;
      const newFame = clamp(state.fame + fameChange);

      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
      });
      return { ok: true, outcome: isGood ? o.good : o.bad, title: 'Paparazzi', emoji: '📷' };
    },

    /**
     * Respond to an active scandal.
     * @param {string} scandalId - Scandal instance id
     * @param {string} response - One of: apologize, deny, ignore, deflect
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    handleScandal: (scandalId, response) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };

      const idx = state.activeScandals.findIndex((s) => s.id === scandalId);
      if (idx === -1) return { ok: false, reason: 'Scandal not found.' };

      const scandal = state.activeScandals[idx];
      const scandalDef = SCANDAL_TYPES.find((s) => s.id === scandal.type) || SCANDAL_TYPES[0];

      const responseEffects = {
        apologize: { fameRecover: rand(1, 3), successChance: 0.6, msg: 'Your public apology was well-received.', failMsg: 'Your apology felt hollow. People aren\'t buying it.' },
        deny: { fameRecover: rand(2, 5), successChance: 0.3, msg: 'You denied everything and people moved on.', failMsg: 'Your denial made things worse. Evidence surfaced.' },
        ignore: { fameRecover: rand(0, 2), successChance: 0.4, msg: 'You stayed silent and the news cycle moved on.', failMsg: 'Your silence was taken as guilt.' },
        deflect: { fameRecover: rand(1, 4), successChance: 0.35, msg: 'You deflected attention to another topic successfully.', failMsg: 'Your deflection was transparent. Critics piled on.' },
      };

      const effect = responseEffects[response];
      if (!effect) return { ok: false, reason: 'Invalid response. Use: apologize, deny, ignore, deflect.' };

      const success = chance(effect.successChance);
      let fameChange = success ? effect.fameRecover : -rand(2, 5);
      const newScandals = success ? state.activeScandals.filter((_, i) => i !== idx) : state.activeScandals;
      const newFame = clamp(state.fame + fameChange);
      const angerChange = success ? -rand(2, 5) : rand(3, 8);

      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        activeScandals: newScandals,
        criticsAnger: clamp(state.criticsAnger + angerChange),
      });
      return { ok: true, outcome: success ? effect.msg : effect.failMsg, title: scandalDef.label, emoji: scandalDef.emoji };
    },

    /**
     * Do charity work to boost fame and happiness.
     * @param {number} amount - Dollar amount to donate
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    doCharity: (amount) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (amount <= 0) return { ok: false, reason: 'Must donate a positive amount.' };
      if ((state.money || 0) < amount) return { ok: false, reason: 'Cannot afford this donation.' };

      const fameBoost = Math.min(8, Math.floor(amount / 10000));
      const happBoost = rand(3, 10);
      const angerReduction = rand(2, 6);
      const newFame = clamp(state.fame + fameBoost);

      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        money: Math.round((state.money || 0) - amount),
        criticsAnger: clamp(state.criticsAnger - angerReduction),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + happBoost) },
      });
      return { ok: true, outcome: `You donated $${amount.toLocaleString()} to charity. Public image improved.`, title: 'Charity', emoji: '❤️' };
    },

    /**
     * Start an OnlyFans account.
     * @param {number} subFee - Monthly subscription fee ($5-$50)
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    startOnlyFans: (subFee) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.age < 18) return { ok: false, reason: 'Must be 18+ for OnlyFans.' };
      if (state.onlyfans) return { ok: false, reason: 'You already have an OnlyFans account.' };

      const fee = clamp(subFee, 5, 50);
      const totalFollowers = Object.values(state.socialMedia).reduce((sum, p) => sum + (p.followers || 0), 0);
      const startingSubs = Math.floor(totalFollowers * (state.fame > 50 ? 0.05 : 0.01));

      set({
        onlyfans: { subscribers: startingSubs, subFee: fee, monthlyIncome: startingSubs * fee, wishlistValue: 0 },
      });
      return { ok: true, outcome: `OnlyFans launched at $${fee}/mo. Starting with ${startingSubs.toLocaleString()} subscribers.`, title: 'OnlyFans Started', emoji: '🔥' };
    },

    /**
     * Collect tips and handle subscriber requests on OnlyFans.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    collectOnlyFansTips: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.onlyfans) return { ok: false, reason: 'No OnlyFans account.' };

      const tips = rand(100, 5000) * Math.ceil(state.onlyfans.subscribers / 1000);
      const wishlistGift = chance(0.3) ? rand(1000, 50000) : 0;
      const subChange = chance(0.7) ? rand(50, 500) : -rand(20, 200);
      const newSubs = Math.max(0, state.onlyfans.subscribers + subChange);
      const newIncome = newSubs * state.onlyfans.subFee;

      set({
        onlyfans: { ...state.onlyfans, subscribers: newSubs, monthlyIncome: newIncome, wishlistValue: state.onlyfans.wishlistValue + wishlistGift },
        money: Math.round((state.money || 0) + tips + wishlistGift),
      });

      let msg = `Collected $${tips.toLocaleString()} in tips.`;
      if (wishlistGift > 0) msg += ` A subscriber gifted you $${wishlistGift.toLocaleString()} from your wishlist!`;
      if (subChange < 0) msg += ` Lost ${Math.abs(subChange)} subscribers.`;
      return { ok: true, outcome: msg, title: 'OnlyFans Tips', emoji: '💰' };
    },

    /**
     * Promote a product on social media for pay (risk of backfire).
     * @param {string} platform - Platform id
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    promoteProduct: (platform) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.fame < 10) return { ok: false, reason: 'Not famous enough for product promotions.' };

      const plat = SOCIAL_PLATFORMS.find((p) => p.id === platform);
      if (!plat) return { ok: false, reason: 'Unknown platform.' };

      const current = state.socialMedia[platform];
      if (!current || current.followers < 1000) return { ok: false, reason: 'Need at least 1,000 followers on this platform.' };

      const pay = Math.round(current.followers * 0.01 * rand(1, 5));
      const backfired = chance(0.2);

      if (backfired) {
        const followerLoss = rand(100, 2000);
        const newFollowers = Math.max(0, current.followers - followerLoss);
        const newFame = clamp(state.fame - rand(2, 5));
        set({
          fame: newFame,
          fameTier: getTierForFame(newFame),
          socialMedia: { ...state.socialMedia, [platform]: { ...current, followers: newFollowers } },
        });
        return { ok: true, outcome: `Your followers hated the product promotion. Lost ${followerLoss} followers.`, title: 'Promo Backfired', emoji: '👎' };
      }

      const fameGain = rand(1, 3);
      const newFame = clamp(state.fame + fameGain);
      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        money: Math.round((state.money || 0) + pay),
      });
      return { ok: true, outcome: `Product promotion earned $${pay.toLocaleString()}. Followers approved.`, title: 'Promotion', emoji: '📣' };
    },

    /**
     * Handle a stalker encounter.
     * @param {string} response - One of: plead, ignore, call_police
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    handleStalker: (response) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.hasStalker) return { ok: false, reason: 'No active stalker situation.' };

      const effects = {
        plead: { resolveChance: 0.3, fameChange: 0, msg: 'You pleaded with them to stop.', failMsg: 'They ignored your pleas and continued stalking.' },
        ignore: { resolveChance: 0.4, fameChange: -1, msg: 'You ignored them and they eventually lost interest.', failMsg: 'Ignoring them emboldened them. The stalking intensified.' },
        call_police: { resolveChance: 0.8, fameChange: rand(1, 3), msg: 'Police intervened. The stalker was arrested.', failMsg: 'Police couldn\'t find enough evidence to act.' },
      };

      const effect = effects[response];
      if (!effect) return { ok: false, reason: 'Invalid response. Use: plead, ignore, call_police.' };

      const resolved = chance(effect.resolveChance);
      const newFame = clamp(state.fame + effect.fameChange);

      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        hasStalker: !resolved,
      });
      return { ok: true, outcome: resolved ? effect.msg : effect.failMsg, title: 'Stalker', emoji: resolved ? '🛡️' : '😰' };
    },

    /**
     * File a restraining order against a stalker or harasser.
     * @param {string} targetName - Name of the person
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    fileRestrainingOrder: (targetName) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.hasStalker) return { ok: false, reason: 'No grounds for a restraining order right now.' };

      const granted = chance(0.75);
      if (granted) {
        set({
          hasStalker: false,
          restrainingOrders: [...state.restrainingOrders, { targetName, yearsRemaining: rand(2, 5) }],
        });
        return { ok: true, outcome: `Restraining order granted against ${targetName}. They must stay away.`, title: 'Restraining Order', emoji: '⚖️' };
      }
      return { ok: true, outcome: 'The court denied your restraining order request. Insufficient evidence.', title: 'Order Denied', emoji: '❌' };
    },

    /**
     * Attempt a comeback after losing fame.
     * @param {string} method - One of: viral_post, new_project, bestseller, date_famous, reality_show
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    attemptComeback: (method) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.fame >= 25) return { ok: false, reason: 'You are still famous. No comeback needed.' };
      if (!COMEBACK_METHODS.includes(method)) return { ok: false, reason: 'Invalid comeback method.' };

      const difficulty = 0.3 + (state.comebackAttempts * 0.1);
      const agePenalty = state.age > 50 ? 0.15 : 0;
      const successChance = clamp(0.5 - difficulty - agePenalty, 0.05, 0.6);
      const success = chance(successChance);

      if (success) {
        const fameGain = rand(15, 35);
        const newFame = clamp(state.fame + fameGain);
        set({
          fame: newFame,
          fameTier: getTierForFame(newFame),
          fameBarVisible: true,
          comebackAttempts: state.comebackAttempts + 1,
          stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(10, 20)) },
        });
        return { ok: true, outcome: `Your comeback worked! Fame surged to ${newFame}%. The public loves a redemption arc.`, title: 'Comeback!', emoji: '🔥' };
      }

      set({
        comebackAttempts: state.comebackAttempts + 1,
        stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(5, 10)) },
      });
      return { ok: true, outcome: 'Your comeback attempt fell flat. The public has moved on.', title: 'Failed Comeback', emoji: '😞' };
    },

    /**
     * Retire from public life — accelerates fame decay, removes fame activities.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    retireFromPublicLife: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.fame < 10) return { ok: false, reason: 'You are not famous enough to retire from public life.' };

      set({
        fameDecayRate: 8,
        fameSource: null,
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(5, 15)) },
      });
      return { ok: true, outcome: 'You announced your retirement from public life. Fame will fade quickly now.', title: 'Retired from Spotlight', emoji: '🏖️' };
    },

    /**
     * Annual fame tick — handles decay, random events (paparazzi, scandals, stalkers),
     * OnlyFans income, restraining order countdown, and tier recalculation.
     * Called by the main ageUp function each year.
     */
    fameAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;

      let newFame = state.fame;
      let newScandals = [...state.activeScandals];
      let newStalker = state.hasStalker;
      let newOrders = state.restrainingOrders;
      let moneyDelta = 0;
      let happDelta = 0;

      // ── Passive fame decay ───────────────────────────────────────────────
      if (newFame > 0) {
        const decay = state.fameDecayRate + (state.age > 50 ? rand(1, 3) : 0);
        newFame = clamp(newFame - decay);
      }

      // ── Fame bar visibility ──────────────────────────────────────────────
      const barVisible = newFame >= 5;

      // ── Random scandal (famous characters only) ──────────────────────────
      if (newFame >= 25 && chance(0.08 + state.criticsAnger / 500)) {
        const scandalType = pick(SCANDAL_TYPES);
        newFame = clamp(newFame - scandalType.fameLoss);
        newScandals.push({ id: uid(), type: scandalType.id, severity: scandalType.fameLoss, yearStarted: state.age });
        happDelta -= rand(5, 15);
      }

      // ── Random stalker event ─────────────────────────────────────────────
      if (newFame >= 30 && !newStalker && chance(0.06)) {
        newStalker = true;
        happDelta -= rand(3, 8);
      }

      // ── OnlyFans annual income ───────────────────────────────────────────
      let newOnlyfans = state.onlyfans;
      if (state.onlyfans) {
        const subGrowth = newFame > 50 ? rand(100, 2000) : rand(-100, 500);
        const feeTooHigh = state.onlyfans.subFee > 30 && chance(0.3);
        const subChange = feeTooHigh ? -rand(200, 1000) : subGrowth;
        const newSubs = Math.max(0, state.onlyfans.subscribers + subChange);
        const annualIncome = newSubs * state.onlyfans.subFee * 12;
        moneyDelta += annualIncome;
        newOnlyfans = { ...state.onlyfans, subscribers: newSubs, monthlyIncome: newSubs * state.onlyfans.subFee };
      }

      // ── Restraining order countdown ──────────────────────────────────────
      newOrders = state.restrainingOrders
        .map((o) => ({ ...o, yearsRemaining: o.yearsRemaining - 1 }))
        .filter((o) => o.yearsRemaining > 0);

      // ── Critics anger natural decay ──────────────────────────────────────
      const newAnger = clamp(state.criticsAnger - rand(1, 3));

      // ── Social media monetization (YouTube, Twitch) ──────────────────────
      for (const [platId, platData] of Object.entries(state.socialMedia)) {
        const platDef = SOCIAL_PLATFORMS.find((p) => p.id === platId);
        if (platDef && platDef.monetizable && platData.followers > 10000) {
          moneyDelta += Math.round(platData.followers * 0.005 * 12);
        }
      }

      // ── Apply ────────────────────────────────────────────────────────────
      set({
        fame: newFame,
        fameTier: getTierForFame(newFame),
        fameBarVisible: barVisible,
        activeScandals: newScandals,
        hasStalker: newStalker,
        restrainingOrders: newOrders,
        onlyfans: newOnlyfans,
        criticsAnger: newAnger,
        money: Math.round((state.money || 0) + moneyDelta),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + happDelta) },
      });
    },
  };
}

// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Determine the current fame tier based on fame value.
 * @param {number} fame - Current fame 0-100
 * @returns {string|null} Tier id or null
 */
function getTierForFame(fame) {
  if (fame < FAME_TIERS[1].minFame) return null;
  let tier = FAME_TIERS[0].id;
  for (const t of FAME_TIERS) {
    if (fame >= t.minFame) tier = t.id;
  }
  return tier;
}
