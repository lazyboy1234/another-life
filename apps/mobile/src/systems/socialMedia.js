/**
 * @file socialMedia.js
 * @description Social media system for Another Life — platforms, posting, follower growth,
 * viral events, brand deals, trolling, account suspension, livestreaming, and hacker events.
 * Exports a Zustand slice factory `createSocialMediaSlice(set, get)` plus named data constants.
 * Matches the doActivity() return signature: { ok, outcome, title, emoji, died }
 *
 * @module systems/socialMedia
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

// ─── Data Tables ─────────────────────────────────────────────────────────────

/**
 * @typedef {Object} Platform
 * @property {string} id
 * @property {string} label
 * @property {string} emoji
 * @property {boolean} monetizable
 * @property {boolean} canBuyFollowers
 * @property {boolean} canTroll
 * @property {boolean} canBeTrolled
 * @property {boolean} canLivestream
 * @property {string[]} postTypes
 * @property {number} minAge
 */

/** @type {Platform[]} */
export const PLATFORMS = [
  { id: "facebook", label: "Facebook", emoji: "📘", monetizable: false, canBuyFollowers: false, canTroll: true, canBeTrolled: true, canLivestream: false, postTypes: ["blog_post", "family_photo", "meme", "reshare"], minAge: 13 },
  { id: "instagram", label: "Instagram", emoji: "📸", monetizable: false, canBuyFollowers: true, canTroll: true, canBeTrolled: true, canLivestream: false, postTypes: ["selfie", "story", "thirst_trap", "food_photo", "meme"], minAge: 13 },
  { id: "tiktok", label: "TikTok", emoji: "🎵", monetizable: false, canBuyFollowers: true, canTroll: false, canBeTrolled: false, canLivestream: false, postTypes: ["dance", "challenge", "skit", "vlog", "political", "product_review"], minAge: 13 },
  { id: "twitter", label: "Twitter", emoji: "🐦", monetizable: false, canBuyFollowers: true, canTroll: true, canBeTrolled: true, canLivestream: false, postTypes: ["tweet", "poll", "retweet", "meme"], minAge: 13 },
  { id: "youtube", label: "YouTube", emoji: "▶️", monetizable: true, canBuyFollowers: true, canTroll: false, canBeTrolled: false, canLivestream: false, postTypes: ["gaming", "educational", "how_to", "vlog", "unboxing", "haul"], minAge: 13 },
  { id: "twitch", label: "Twitch", emoji: "🟣", monetizable: true, canBuyFollowers: true, canTroll: false, canBeTrolled: false, canLivestream: true, postTypes: ["livestream"], minAge: 13 },
  { id: "onlyfans", label: "OnlyFans", emoji: "🔥", monetizable: true, canBuyFollowers: false, canTroll: false, canBeTrolled: false, canLivestream: false, postTypes: ["exclusive_content", "cross_promote"], minAge: 18 },
];

/** @type {{ id: string, label: string, emoji: string, followerMultiplier: number, fameBoost: number }[]} */
export const VIRAL_EVENTS = [
  { id: "mega_viral", label: "Mega Viral", emoji: "🚀", followerMultiplier: 50, fameBoost: 15 },
  { id: "viral", label: "Viral", emoji: "🔥", followerMultiplier: 20, fameBoost: 8 },
  { id: "trending", label: "Trending", emoji: "📈", followerMultiplier: 8, fameBoost: 4 },
  { id: "minor_buzz", label: "Minor Buzz", emoji: "💬", followerMultiplier: 3, fameBoost: 1 },
];

/** @type {{ id: string, label: string, emoji: string, minFollowers: number, payPerFollower: number, fameRisk: number }[]} */
export const BRAND_DEAL_TIERS = [
  { id: "local", label: "Local Brand", emoji: "🏪", minFollowers: 1000, payPerFollower: 0.005, fameRisk: 0.05 },
  { id: "regional", label: "Regional Brand", emoji: "🏬", minFollowers: 10000, payPerFollower: 0.01, fameRisk: 0.10 },
  { id: "national", label: "National Brand", emoji: "🏢", minFollowers: 100000, payPerFollower: 0.02, fameRisk: 0.15 },
  { id: "global", label: "Global Brand", emoji: "🌍", minFollowers: 500000, payPerFollower: 0.04, fameRisk: 0.20 },
  { id: "luxury", label: "Luxury Brand", emoji: "💎", minFollowers: 1000000, payPerFollower: 0.08, fameRisk: 0.25 },
];

const STREAM_LENGTHS = [
  { id: "short", label: "Short (1-3h)", healthDmg: 0, followerBonus: 1.0 },
  { id: "medium", label: "Medium (4-6h)", healthDmg: 0, followerBonus: 1.5 },
  { id: "long", label: "Long (7-12h)", healthDmg: 4, followerBonus: 2.5 },
  { id: "marathon", label: "Marathon (24h)", healthDmg: 16, followerBonus: 5.0 },
];

const TWITCH_CATEGORIES = [
  "Among Us", "ASMR", "Beauty", "BitLife", "Call of Duty", "Cooking",
  "Dead By Daylight", "Fortnite", "Just Chatting", "League of Legends",
  "Minecraft", "Pokémon", "World of Warcraft",
];

const SUSPENSION_REASONS = ["spamming", "abusive_behavior", "unspecified"];

const APPEAL_OPTIONS = [
  { id: "apologize", label: "Apologize", successRate: 0.75 },
  { id: "misunderstanding", label: "Claim a misunderstanding", successRate: 0.60 },
  { id: "confused", label: "Act confused", successRate: 0.45 },
  { id: "angry_email", label: "Write an angry email", successRate: 0.15 },
  { id: "threaten", label: "Threaten them", successRate: 0.05 },
];

const TROLL_DISEASES = [
  "Hemorrhoids", "Bowel Incontinence", "Constipation",
  "Genital Retraction Syndrome", "Diarrhea",
];

const STALKER_OPTIONS = [
  { id: "plead", label: "Plead with them", successRate: 0.4 },
  { id: "ignore", label: "Ignore them", successRate: 0.5 },
  { id: "police", label: "Call the police", successRate: 0.7 },
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the social media Zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {Object} Slice state and actions
 */
export function createSocialMediaSlice(set, get) {
  return {
    // ─── Social Media State ────────────────────────────────────────────────
    /** @type {Object.<string, { followers: number, verified: boolean, monetized: boolean, suspended: boolean, suspendedReason: string|null, postsThisYear: number, totalPosts: number, joinedAge: number }>} */
    socialAccounts: {},
    /** @type {number} */
    socialMediaPostsLifetime: 0,
    /** @type {string|null} */
    onlyfansPrice: null,
    /** @type {string[]} */
    activeDiseasesFromTrolling: [],
    /** @type {number} */
    trollCount: 0,
    /** @type {boolean} */
    hasStalker: false,

    // ─── Actions ───────────────────────────────────────────────────────────

    /**
     * Create an account on a platform.
     * @param {string} platformId
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    createSocialAccount: (platformId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };
      if (state.age < platform.minAge) return { ok: false, outcome: `Must be at least ${platform.minAge}.`, title: platform.label, emoji: platform.emoji };

      const accounts = { ...state.socialAccounts };
      if (accounts[platformId]) return { ok: false, outcome: "You already have this account.", title: platform.label, emoji: platform.emoji };

      accounts[platformId] = { followers: 0, verified: false, monetized: false, suspended: false, suspendedReason: null, postsThisYear: 0, totalPosts: 0, joinedAge: state.age };
      set({ socialAccounts: accounts });
      return { ok: true, outcome: `You created a ${platform.label} account.`, title: platform.label, emoji: platform.emoji };
    },

    /**
     * Post content on a platform.
     * @param {string} platformId
     * @param {string} [postType]
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    postContent: (platformId, postType) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: platform.label, emoji: "🚫" };

      const type = postType || pick(platform.postTypes);
      const fame = state.stats?.fame || 0;
      const baseGain = rand(5, 50) + Math.floor(fame / 5);

      // Viral check
      const viralChance = 0.02 + (fame / 1000) + (acct.postsThisYear >= 4 ? 0.02 : 0);
      let viralEvent = null;
      let followerGain = baseGain;

      if (chance(viralChance)) {
        const roll = Math.random();
        if (roll < 0.05) viralEvent = VIRAL_EVENTS[0];
        else if (roll < 0.20) viralEvent = VIRAL_EVENTS[1];
        else if (roll < 0.50) viralEvent = VIRAL_EVENTS[2];
        else viralEvent = VIRAL_EVENTS[3];
        followerGain = baseGain * viralEvent.followerMultiplier;
      }

      // Decay check — if fame dropped and character is inactive/unfamous, lose followers
      if (fame < 10 && acct.followers > 50000 && chance(0.3)) {
        const loss = rand(100, 2000);
        acct.followers = Math.max(0, acct.followers - loss);
        acct.postsThisYear += 1;
        acct.totalPosts += 1;
        accounts[platformId] = acct;
        set({ socialAccounts: accounts, socialMediaPostsLifetime: state.socialMediaPostsLifetime + 1 });
        return { ok: true, outcome: `Your ${platform.label} post flopped. Lost ${loss} followers.`, title: platform.label, emoji: "📉" };
      }

      acct.followers += followerGain;
      acct.postsThisYear += 1;
      acct.totalPosts += 1;
      accounts[platformId] = acct;

      const stats = { ...state.stats };
      if (viralEvent) {
        stats.fame = clamp((stats.fame || 0) + viralEvent.fameBoost);
      }

      set({ socialAccounts: accounts, stats, socialMediaPostsLifetime: state.socialMediaPostsLifetime + 1 });

      let outcome = `You posted a ${type.replace(/_/g, " ")} on ${platform.label}. +${followerGain} followers.`;
      if (viralEvent) outcome += ` ${viralEvent.emoji} It went ${viralEvent.label.toLowerCase()}!`;
      return { ok: true, outcome, title: platform.label, emoji: viralEvent ? viralEvent.emoji : platform.emoji };
    },

    /**
     * Buy followers/subscribers for a platform.
     * @param {string} platformId
     * @param {number} amount - Number of followers to buy
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    buyFollowers: (platformId, amount) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };
      if (!platform.canBuyFollowers) return { ok: false, outcome: `Can't buy followers on ${platform.label}.`, title: platform.label, emoji: platform.emoji };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: platform.label, emoji: "🚫" };

      const count = amount || rand(500, 5000);
      const cost = Math.ceil(count * 0.02);
      if (state.money < cost) return { ok: false, outcome: `Can't afford $${cost}.`, title: platform.label, emoji: platform.emoji };

      acct.followers += count;
      accounts[platformId] = acct;
      let money = state.money - cost;

      // Suspension risk for spamming
      const suspensionRisk = count > 10000 ? 0.30 : count > 5000 ? 0.15 : 0.05;
      let outcome = `Bought ${count.toLocaleString()} followers on ${platform.label} for $${cost}.`;

      if (chance(suspensionRisk)) {
        acct.suspended = true;
        acct.suspendedReason = "spamming";
        accounts[platformId] = acct;
        outcome += " ⚠️ Your account was suspended for spamming!";
      }

      set({ socialAccounts: accounts, money: Math.round(money) });
      return { ok: true, outcome, title: platform.label, emoji: acct.suspended ? "🚫" : platform.emoji };
    },

    /**
     * Request verification on a platform.
     * @param {string} platformId
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    requestVerification: (platformId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (acct.verified) return { ok: false, outcome: "Already verified.", title: platform.label, emoji: "✅" };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: platform.label, emoji: "🚫" };

      const fame = state.stats?.fame || 0;
      if (acct.followers < 100000 && fame < 50) {
        return { ok: false, outcome: "Need 100k+ followers or high fame to verify.", title: platform.label, emoji: platform.emoji };
      }

      acct.verified = true;
      accounts[platformId] = acct;
      set({ socialAccounts: accounts });
      return { ok: true, outcome: `You are now verified on ${platform.label}! ✅`, title: platform.label, emoji: "✅" };
    },

    /**
     * Monetize a platform account (YouTube, Twitch, OnlyFans).
     * @param {string} platformId
     * @param {number} [subscriptionPrice] - OnlyFans subscription price
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    monetizeAccount: (platformId, subscriptionPrice) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };
      if (!platform.monetizable) return { ok: false, outcome: `${platform.label} cannot be monetized.`, title: platform.label, emoji: platform.emoji };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (acct.monetized) return { ok: false, outcome: "Already monetized.", title: platform.label, emoji: "💰" };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: platform.label, emoji: "🚫" };

      if (platformId === "youtube" && acct.followers < 1000) return { ok: false, outcome: "Need 1,000+ subscribers to monetize YouTube.", title: platform.label, emoji: platform.emoji };
      if (platformId === "twitch" && acct.followers < 500) return { ok: false, outcome: "Need 500+ followers for Twitch affiliate.", title: platform.label, emoji: platform.emoji };

      acct.monetized = true;
      accounts[platformId] = acct;

      const updates = { socialAccounts: accounts };
      if (platformId === "onlyfans") {
        updates.onlyfansPrice = subscriptionPrice || 10;
      }

      set(updates);
      return { ok: true, outcome: `${platform.label} is now monetized! 💰`, title: platform.label, emoji: "💰" };
    },

    /**
     * Promote a product (brand deal) on a platform.
     * @param {string} platformId
     * @param {string} [tierId] - Brand deal tier id
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    promoteProduct: (platformId, tierId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: platform.label, emoji: "🚫" };

      // Find best eligible tier
      const eligible = BRAND_DEAL_TIERS.filter((t) => acct.followers >= t.minFollowers);
      if (eligible.length === 0) return { ok: false, outcome: "Not enough followers for brand deals.", title: platform.label, emoji: platform.emoji };

      const tier = tierId ? eligible.find((t) => t.id === tierId) || eligible[eligible.length - 1] : eligible[eligible.length - 1];
      const payout = Math.round(acct.followers * tier.payPerFollower);
      const stats = { ...state.stats };
      let money = state.money + payout;
      let outcome = `${tier.emoji} ${tier.label} deal on ${platform.label}: earned $${payout.toLocaleString()}.`;

      // Risk: followers dislike the product
      if (chance(tier.fameRisk)) {
        const loss = rand(500, 5000);
        acct.followers = Math.max(0, acct.followers - loss);
        stats.fame = clamp((stats.fame || 0) - rand(2, 6));
        outcome += ` Followers hated it — lost ${loss} followers and some fame.`;
      }

      accounts[platformId] = acct;
      set({ socialAccounts: accounts, stats, money: Math.round(money) });
      return { ok: true, outcome, title: "Brand Deal", emoji: tier.emoji };
    },

    /**
     * Troll someone on a platform.
     * @param {string} platformId
     * @param {string} target - "celebrity"|"friend"|"family"|"enemy"|"bitlife"
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    trollSomeone: (platformId, target) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };
      if (!platform.canTroll) return { ok: false, outcome: `Can't troll on ${platform.label}.`, title: platform.label, emoji: platform.emoji };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: platform.label, emoji: "🚫" };

      const trollCount = state.trollCount + 1;
      let outcome = "";
      let diseases = [...state.activeDiseasesFromTrolling];

      // Easter egg: trolling BitLife gives a disease
      if (target === "bitlife") {
        const disease = pick(TROLL_DISEASES);
        diseases.push(disease);
        set({ trollCount, activeDiseasesFromTrolling: diseases });
        return { ok: true, outcome: `You trolled @BitLifeApp. You contracted ${disease}. 🤡`, title: "Troll", emoji: "🦠" };
      }

      // Trolling family/friends damages relationships
      if (target === "friend" || target === "family") {
        outcome = `You trolled a ${target} online. Your relationship took a hit.`;
      } else {
        outcome = `You trolled a ${target} on ${platform.label}. Savage.`;
      }

      // Suspension risk for excessive trolling
      if (trollCount > 5 && chance(0.20)) {
        acct.suspended = true;
        acct.suspendedReason = "abusive_behavior";
        accounts[platformId] = acct;
        outcome += " ⚠️ Account suspended for abusive behavior!";
      }

      set({ socialAccounts: accounts, trollCount });
      return { ok: true, outcome, title: "Troll", emoji: "🧌" };
    },

    /**
     * Respond to a troll on your post.
     * @param {string} response - "block"|"troll_back"|"ignore"|"meet_in_person"
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    respondToTroll: (response) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const stats = { ...state.stats };
      let outcome = "";

      switch (response) {
        case "block":
          outcome = "You blocked the troll. Peace restored.";
          stats.happiness = clamp(stats.happiness + rand(1, 3));
          break;
        case "troll_back":
          if (chance(0.5)) {
            outcome = "You roasted them back. Your followers loved it.";
            stats.happiness = clamp(stats.happiness + rand(2, 5));
          } else {
            outcome = "You trolled them back but it escalated. Stressful.";
            stats.happiness = clamp(stats.happiness - rand(2, 4));
          }
          break;
        case "ignore":
          outcome = "You ignored the troll. Took the high road.";
          break;
        case "meet_in_person":
          if (chance(0.3)) {
            outcome = "You met the troll in person. They apologized.";
            stats.happiness = clamp(stats.happiness + rand(3, 6));
          } else {
            outcome = "You met the troll in person. It got ugly.";
            stats.health = clamp(stats.health - rand(5, 15));
          }
          break;
        default:
          return { ok: false, outcome: "Unknown response.", title: "Troll", emoji: "❓" };
      }

      set({ stats });
      return { ok: true, outcome, title: "Troll Response", emoji: "🧌" };
    },

    /**
     * Start a Twitch livestream.
     * @param {string} lengthId - "short"|"medium"|"long"|"marathon"
     * @param {string} [category] - Twitch game category
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    startLivestream: (lengthId, category) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const accounts = { ...state.socialAccounts };
      const acct = accounts.twitch;
      if (!acct) return { ok: false, outcome: "You don't have a Twitch account.", title: "Twitch", emoji: "🟣" };
      if (acct.suspended) return { ok: false, outcome: "Account is suspended.", title: "Twitch", emoji: "🚫" };

      const length = STREAM_LENGTHS.find((s) => s.id === lengthId);
      if (!length) return { ok: false, outcome: "Unknown stream length.", title: "Twitch", emoji: "❓" };

      const cat = category || pick(TWITCH_CATEGORIES);
      const stats = { ...state.stats };
      const fame = stats.fame || 0;
      const baseGain = rand(10, 80) + Math.floor(fame / 4);
      const followerGain = Math.round(baseGain * length.followerBonus);

      if (length.healthDmg > 0) {
        stats.health = clamp(stats.health - length.healthDmg);
      }

      // Viral check for streams
      const viralChance = 0.03 + (fame / 800);
      let viralEvent = null;
      let totalGain = followerGain;

      if (chance(viralChance)) {
        viralEvent = chance(0.3) ? VIRAL_EVENTS[1] : VIRAL_EVENTS[2];
        totalGain = followerGain * viralEvent.followerMultiplier;
        stats.fame = clamp((stats.fame || 0) + viralEvent.fameBoost);
      }

      acct.followers += totalGain;
      acct.postsThisYear += 1;
      acct.totalPosts += 1;
      accounts.twitch = acct;

      set({ socialAccounts: accounts, stats, socialMediaPostsLifetime: state.socialMediaPostsLifetime + 1 });

      let outcome = `You streamed ${cat} for ${length.label}. +${totalGain} followers.`;
      if (length.healthDmg > 0) outcome += ` Lost ${length.healthDmg}% health from exhaustion.`;
      if (viralEvent) outcome += ` ${viralEvent.emoji} Stream went ${viralEvent.label.toLowerCase()}!`;
      return { ok: true, outcome, title: "Livestream", emoji: "🟣" };
    },

    /**
     * Appeal a suspended account.
     * @param {string} platformId
     * @param {string} appealId - Appeal option id
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    appealSuspension: (platformId, appealId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };

      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) return { ok: false, outcome: "Unknown platform.", title: "Error", emoji: "❓" };

      const accounts = { ...state.socialAccounts };
      const acct = accounts[platformId];
      if (!acct) return { ok: false, outcome: "You don't have this account.", title: platform.label, emoji: platform.emoji };
      if (!acct.suspended) return { ok: false, outcome: "Account is not suspended.", title: platform.label, emoji: platform.emoji };

      const appeal = APPEAL_OPTIONS.find((a) => a.id === appealId);
      if (!appeal) return { ok: false, outcome: "Unknown appeal option.", title: "Appeal", emoji: "❓" };

      if (chance(appeal.successRate)) {
        acct.suspended = false;
        acct.suspendedReason = null;
        accounts[platformId] = acct;
        set({ socialAccounts: accounts });
        return { ok: true, outcome: `Appeal successful! Your ${platform.label} account is restored.`, title: "Appeal", emoji: "✅" };
      }

      return { ok: true, outcome: `Appeal denied. Your ${platform.label} account remains suspended.`, title: "Appeal", emoji: "❌" };
    },

    /**
     * Handle a stalker event.
     * @param {string} responseId - "plead"|"ignore"|"police"
     * @returns {{ ok: boolean, outcome: string, title: string, emoji: string }}
     */
    handleStalker: (responseId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: "Not alive.", title: "Dead", emoji: "💀" };
      if (!state.hasStalker) return { ok: false, outcome: "No stalker to deal with.", title: "Stalker", emoji: "👤" };

      const option = STALKER_OPTIONS.find((o) => o.id === responseId);
      if (!option) return { ok: false, outcome: "Unknown response.", title: "Stalker", emoji: "❓" };

      const stats = { ...state.stats };
      let outcome = "";

      if (chance(option.successRate)) {
        outcome = `You chose to ${option.label.toLowerCase()}. The stalker backed off.`;
        stats.happiness = clamp(stats.happiness + rand(3, 8));
        set({ hasStalker: false, stats });
      } else {
        outcome = `You chose to ${option.label.toLowerCase()}. The stalker didn't stop. Unsettling.`;
        stats.happiness = clamp(stats.happiness - rand(5, 10));
        stats.fame = clamp((stats.fame || 0) - rand(1, 3));
        set({ stats });
      }

      return { ok: true, outcome, title: "Stalker", emoji: "👤" };
    },

    /**
     * Annual tick for social media — monetization income, follower decay, random events (hacker, stalker, trolls).
     * @returns {{ events: string[] }} List of event descriptions that occurred
     */
    socialMediaAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return { events: [] };

      const accounts = { ...state.socialAccounts };
      const stats = { ...state.stats };
      let money = state.money;
      const events = [];
      let hasStalker = state.hasStalker;

      for (const [platformId, acct] of Object.entries(accounts)) {
        if (acct.suspended) continue;

        // Monetization income
        if (acct.monetized) {
          let income = 0;
          if (platformId === "youtube") {
            income = Math.round(acct.followers * rand(1, 3) * 0.005);
          } else if (platformId === "twitch") {
            income = Math.round(acct.followers * rand(1, 4) * 0.003);
          } else if (platformId === "onlyfans") {
            const price = state.onlyfansPrice || 10;
            const activeSubscribers = Math.round(acct.followers * (rand(5, 20) / 100));
            income = activeSubscribers * price * 12;
            const tips = chance(0.4) ? rand(100, 5000) : 0;
            income += tips;
          }
          if (income > 0) {
            money += income;
            events.push(`💰 Earned $${income.toLocaleString()} from ${PLATFORMS.find((p) => p.id === platformId)?.label || platformId}.`);
          }
        }

        // Follower decay from inactivity
        if (acct.postsThisYear === 0 && acct.followers > 100) {
          const decay = Math.round(acct.followers * (rand(2, 8) / 100));
          acct.followers = Math.max(0, acct.followers - decay);
          events.push(`📉 Lost ${decay} followers on ${PLATFORMS.find((p) => p.id === platformId)?.label || platformId} from inactivity.`);
        }

        // Reset annual post counter
        acct.postsThisYear = 0;
        accounts[platformId] = acct;
      }

      // Hacker event (random)
      const totalFollowers = Object.values(accounts).reduce((sum, a) => sum + a.followers, 0);
      if (totalFollowers > 10000 && chance(0.05)) {
        const targetId = pick(Object.keys(accounts).filter((k) => !accounts[k].suspended));
        if (targetId) {
          const loss = rand(1000, 10000);
          accounts[targetId].followers = Math.max(0, accounts[targetId].followers - loss);
          events.push(`🏴‍☠️ A hacker attacked your ${PLATFORMS.find((p) => p.id === targetId)?.label || targetId} account! Lost ${loss} followers.`);
        }
      }

      // Stalker event (fame-based)
      if (!hasStalker && (stats.fame || 0) > 40 && chance(0.08)) {
        hasStalker = true;
        events.push("👤 You've attracted an online stalker...");
      }

      // Troll event (random incoming troll on eligible platforms)
      const trollablePlatforms = Object.keys(accounts).filter((id) => {
        const p = PLATFORMS.find((pl) => pl.id === id);
        return p && p.canBeTrolled && !accounts[id].suspended && accounts[id].followers > 500;
      });
      if (trollablePlatforms.length > 0 && chance(0.25)) {
        const trollPlatform = pick(trollablePlatforms);
        events.push(`🧌 Someone trolled you on ${PLATFORMS.find((p) => p.id === trollPlatform)?.label || trollPlatform}!`);
      }

      // Reset troll count annually
      set({ socialAccounts: accounts, stats, money: Math.round(money), hasStalker, trollCount: 0 });
      return { events };
    },
  };
}
