/**
 * @file timeMechanics.js
 * @description Time mechanics system for Another Life — age-step toggle (1yr/6mo),
 * batch age-up multiplier (1x/5x/10x), Time Machine rewind, save slots,
 * generational play with karma carry-over, God Mode stat/life editor,
 * and country swap (emigration + golden passport).
 * Exports a Zustand slice factory `createTimeMechanicsSlice(set, get)` plus
 * named constants TIME_MULTIPLIERS and GOD_MODE_ACTIONS.
 *
 * @module systems/timeMechanics
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function rand(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

// ─── Constants ───────────────────────────────────────────────────────────────

/**
 * @typedef {Object} TimeMultiplier
 * @property {string} id - Unique identifier
 * @property {string} label - Display label
 * @property {number} ticks - Number of age ticks per tap
 * @property {number} stepSize - Years per tick (1 or 0.5)
 */

/** Available time multipliers for batch age-up */
export const TIME_MULTIPLIERS = {
  NORMAL: { id: "normal", label: "1x", ticks: 1, stepSize: 1 },
  HALF_YEAR: { id: "half_year", label: "½yr", ticks: 1, stepSize: 0.5 },
  FAST_5X: { id: "fast_5x", label: "5x", ticks: 5, stepSize: 1 },
  FAST_10X: { id: "fast_10x", label: "10x", ticks: 10, stepSize: 1 },
};

/**
 * @typedef {Object} GodModeAction
 * @property {string} id - Action identifier
 * @property {string} label - Display label
 * @property {string} emoji - Display emoji
 * @property {string} category - Grouping category
 */

/** God Mode editable actions/fields */
export const GOD_MODE_ACTIONS = {
  EDIT_LOOKS: { id: "edit_looks", label: "Edit Looks", emoji: "✨", category: "stats" },
  EDIT_SMARTS: { id: "edit_smarts", label: "Edit Smarts", emoji: "🧠", category: "stats" },
  EDIT_HEALTH: { id: "edit_health", label: "Edit Health", emoji: "❤️", category: "stats" },
  EDIT_HAPPINESS: { id: "edit_happiness", label: "Edit Happiness", emoji: "😊", category: "stats" },
  EDIT_KARMA: { id: "edit_karma", label: "Edit Karma", emoji: "☯️", category: "stats" },
  EDIT_NAME: { id: "edit_name", label: "Edit Name", emoji: "📝", category: "identity" },
  EDIT_GENDER: { id: "edit_gender", label: "Edit Gender", emoji: "⚧️", category: "identity" },
  EDIT_COUNTRY: { id: "edit_country", label: "Edit Country", emoji: "🌍", category: "identity" },
  EDIT_NPC_STATS: { id: "edit_npc_stats", label: "Edit NPC Stats", emoji: "👥", category: "npc" },
  EDIT_NPC_NAME: { id: "edit_npc_name", label: "Edit NPC Name", emoji: "🏷️", category: "npc" },
};

/** Maximum years the Time Machine can rewind */
const TIME_MACHINE_MAX_REWIND = 8;

/** Maximum concurrent save slots */
const MAX_SAVE_SLOTS = 10;

/** Maximum generations for free tier */
const FREE_GENERATION_LIMIT = 5;

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the time mechanics Zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {Object} Slice state and actions
 */
export function createTimeMechanicsSlice(set, get) {
  return {
    // ─── Time Mechanics State ────────────────────────────────────────────
    timeMultiplier: TIME_MULTIPLIERS.NORMAL,
    halfYearMode: false,
    timeMachineCharges: 0,
    timeMachineUnlimited: false,
    snapshots: [],
    saveSlots: [],
    currentSlotId: null,
    generationCount: 0,
    generationUnlimited: false,
    godModeEnabled: false,
    goldenPassport: false,

    // ─── Time Step Configuration ─────────────────────────────────────────

    /**
     * Sets the active time multiplier.
     * @param {Object} multiplier - One of TIME_MULTIPLIERS values
     */
    setTimeMultiplier: (multiplier) => {
      set({ timeMultiplier: multiplier });
    },

    /**
     * Toggles half-year age-up mode (0.5yr per tick instead of 1yr).
     */
    toggleHalfYearMode: () => {
      const current = get().halfYearMode;
      const newMultiplier = !current
        ? TIME_MULTIPLIERS.HALF_YEAR
        : TIME_MULTIPLIERS.NORMAL;
      set({ halfYearMode: !current, timeMultiplier: newMultiplier });
    },

    /**
     * Executes a batch age-up based on the current time multiplier.
     * Calls the store's ageUp() for each tick, collecting results.
     * @returns {{ results: Array<{died: boolean, hasEvent?: boolean}>, stoppedEarly: boolean }}
     */
    batchAgeUp: () => {
      const { timeMultiplier } = get();
      const results = [];
      let stoppedEarly = false;

      for (let i = 0; i < timeMultiplier.ticks; i++) {
        const state = get();
        if (!state.isAlive) {
          stoppedEarly = true;
          break;
        }

        // Take snapshot before each tick for Time Machine
        const snapshot = _captureSnapshot(get());
        const snapshots = get().snapshots;
        const trimmed = [...snapshots, snapshot].slice(-TIME_MACHINE_MAX_REWIND);
        set({ snapshots: trimmed });

        const result = state.ageUp();
        results.push(result || { died: false });

        if (result && (result.died || result.hasEvent)) {
          stoppedEarly = i < timeMultiplier.ticks - 1;
          break;
        }
      }

      return { results, stoppedEarly };
    },

    // ─── Time Machine (Rewind) ───────────────────────────────────────────

    /**
     * Grants Time Machine charges.
     * @param {number} count - Number of charges to add
     */
    addTimeMachineCharges: (count) => {
      set({ timeMachineCharges: get().timeMachineCharges + count });
    },

    /**
     * Unlocks unlimited Time Machine usage.
     */
    unlockUnlimitedTimeMachine: () => {
      set({ timeMachineUnlimited: true });
    },

    /**
     * Rewinds the character state by N years (max 8).
     * Restores the snapshot from N ticks ago.
     * @param {number} years - Number of years to rewind (1–8)
     * @returns {{ ok: boolean, outcome: string, rewindTo?: number }}
     */
    useTimeMachine: (years) => {
      const state = get();
      const { snapshots, timeMachineCharges, timeMachineUnlimited } = state;

      if (!timeMachineUnlimited && timeMachineCharges <= 0) {
        return { ok: false, outcome: "No Time Machine charges remaining." };
      }

      const rewindYears = Math.min(years || 1, TIME_MACHINE_MAX_REWIND);
      const targetIndex = snapshots.length - rewindYears;

      if (targetIndex < 0 || snapshots.length === 0) {
        return { ok: false, outcome: "Not enough history to rewind that far." };
      }

      const target = snapshots[targetIndex];
      const remainingSnapshots = snapshots.slice(0, targetIndex);
      const chargesLeft = timeMachineUnlimited
        ? timeMachineCharges
        : timeMachineCharges - 1;

      set({
        ...target,
        snapshots: remainingSnapshots,
        timeMachineCharges: chargesLeft,
        timeMachineUnlimited: state.timeMachineUnlimited,
        godModeEnabled: state.godModeEnabled,
        goldenPassport: state.goldenPassport,
        generationCount: state.generationCount,
        generationUnlimited: state.generationUnlimited,
        saveSlots: state.saveSlots,
        currentSlotId: state.currentSlotId,
        isAlive: true,
      });

      return { ok: true, outcome: `Rewound ${rewindYears} year(s).`, rewindTo: target.age };
    },

    // ─── Save Slots ─────────────────────────────────────────────────────

    /**
     * Saves the current life to a named slot.
     * @param {string} [slotName] - Optional display name for the slot
     * @returns {{ ok: boolean, outcome: string, slotId?: string }}
     */
    saveToSlot: (slotName) => {
      const state = get();
      const { saveSlots, age, name } = state;

      if (age < 1) {
        return { ok: false, outcome: "Must be at least 1 year old to save." };
      }

      if (saveSlots.length >= MAX_SAVE_SLOTS) {
        return { ok: false, outcome: `Maximum ${MAX_SAVE_SLOTS} save slots reached.` };
      }

      const slotId = `slot_${Date.now()}`;
      const snapshot = _captureSnapshot(state);
      const slot = {
        id: slotId,
        name: slotName || `${name} (Age ${age})`,
        savedAt: Date.now(),
        snapshot,
      };

      set({ saveSlots: [...saveSlots, slot], currentSlotId: slotId });
      return { ok: true, outcome: `Saved to slot: ${slot.name}`, slotId };
    },

    /**
     * Loads a life from a save slot by ID.
     * @param {string} slotId - The slot ID to load
     * @returns {{ ok: boolean, outcome: string }}
     */
    loadFromSlot: (slotId) => {
      const { saveSlots } = get();
      const slot = saveSlots.find((s) => s.id === slotId);

      if (!slot) {
        return { ok: false, outcome: "Save slot not found." };
      }

      set({ ...slot.snapshot, currentSlotId: slotId, saveSlots });
      return { ok: true, outcome: `Loaded: ${slot.name}` };
    },

    /**
     * Deletes a save slot by ID.
     * @param {string} slotId - The slot ID to delete
     * @returns {{ ok: boolean, outcome: string }}
     */
    deleteSlot: (slotId) => {
      const { saveSlots, currentSlotId } = get();
      const filtered = saveSlots.filter((s) => s.id !== slotId);

      if (filtered.length === saveSlots.length) {
        return { ok: false, outcome: "Slot not found." };
      }

      set({
        saveSlots: filtered,
        currentSlotId: currentSlotId === slotId ? null : currentSlotId,
      });
      return { ok: true, outcome: "Slot deleted." };
    },

    // ─── Generational Play ───────────────────────────────────────────────

    /**
     * Continues as a child after death — carries karma and inheritance.
     * @param {string} childId - ID or name of the child to continue as
     * @returns {{ ok: boolean, outcome: string }}
     */
    continueAsChild: (childId) => {
      const state = get();
      const { children, generationCount, generationUnlimited, karma, money } = state;

      if (!generationUnlimited && generationCount >= FREE_GENERATION_LIMIT) {
        return { ok: false, outcome: "Generation limit reached. Unlock unlimited generations to continue." };
      }

      const child = children.find(
        (c) => c.name === childId || c.id === childId
      );

      if (!child) {
        return { ok: false, outcome: "Child not found." };
      }

      const inheritedMoney = Math.floor(money * 0.7);
      const inheritedKarma = clamp((karma || 50) + rand(-5, 5));

      set({
        name: child.name,
        age: child.age || 0,
        gender: child.gender || state.gender,
        stats: {
          health: 100,
          happiness: 60 + rand(0, 20),
          smarts: 30 + rand(0, 30),
          looks: 30 + rand(0, 40),
        },
        money: inheritedMoney,
        karma: inheritedKarma,
        isAlive: true,
        causeOfDeath: "",
        career: { label: "Unemployed", emoji: "🪑", tier: 0, salary: 0 },
        education: { label: "Pre-school", emoji: "🧸", tier: 0 },
        relationship: "Single",
        partner: null,
        children: [],
        friends: [],
        eventLog: [],
        usedEventIds: [],
        lifeMoments: [],
        snapshots: [],
        generationCount: generationCount + 1,
        pendingEvent: null,
      });

      return { ok: true, outcome: `Continuing as ${child.name} (Gen ${generationCount + 2}).` };
    },

    /**
     * Unlocks unlimited generational play.
     */
    unlockUnlimitedGenerations: () => {
      set({ generationUnlimited: true });
    },

    // ─── God Mode ────────────────────────────────────────────────────────

    /**
     * Enables God Mode editing.
     */
    enableGodMode: () => {
      set({ godModeEnabled: true });
    },

    /**
     * Edits a character stat via God Mode.
     * @param {string} statKey - One of: health, happiness, smarts, looks
     * @param {number} value - New value (0–100)
     * @returns {{ ok: boolean, outcome: string }}
     */
    godModeEditStat: (statKey, value) => {
      const state = get();
      if (!state.godModeEnabled) {
        return { ok: false, outcome: "God Mode not enabled." };
      }

      const validStats = ["health", "happiness", "smarts", "looks"];
      if (!validStats.includes(statKey)) {
        return { ok: false, outcome: `Invalid stat: ${statKey}` };
      }

      const stats = { ...state.stats, [statKey]: clamp(value) };
      set({ stats });
      return { ok: true, outcome: `Set ${statKey} to ${clamp(value)}.` };
    },

    /**
     * Edits karma via God Mode.
     * @param {number} value - New karma value (0–100)
     * @returns {{ ok: boolean, outcome: string }}
     */
    godModeEditKarma: (value) => {
      if (!get().godModeEnabled) {
        return { ok: false, outcome: "God Mode not enabled." };
      }
      set({ karma: clamp(value) });
      return { ok: true, outcome: `Set karma to ${clamp(value)}.` };
    },

    /**
     * Edits character identity fields via God Mode.
     * @param {Object} fields - Object with keys: name, gender, country, flag
     * @returns {{ ok: boolean, outcome: string }}
     */
    godModeEditIdentity: (fields) => {
      if (!get().godModeEnabled) {
        return { ok: false, outcome: "God Mode not enabled." };
      }

      const updates = {};
      if (fields.name !== undefined) updates.name = fields.name;
      if (fields.gender !== undefined) updates.gender = fields.gender;
      if (fields.country !== undefined) updates.country = fields.country;
      if (fields.flag !== undefined) updates.flag = fields.flag;

      set(updates);
      return { ok: true, outcome: `Identity updated.` };
    },

    /**
     * Edits an NPC's stats or name via God Mode.
     * @param {string} collection - One of: parents, children, friends, relationships
     * @param {number} index - Index in the collection array
     * @param {Object} edits - Fields to update (name, mood, etc.)
     * @returns {{ ok: boolean, outcome: string }}
     */
    godModeEditNpc: (collection, index, edits) => {
      const state = get();
      if (!state.godModeEnabled) {
        return { ok: false, outcome: "God Mode not enabled." };
      }

      const validCollections = ["parents", "children", "friends", "relationships"];
      if (!validCollections.includes(collection)) {
        return { ok: false, outcome: `Invalid collection: ${collection}` };
      }

      const arr = [...(state[collection] || [])];
      if (index < 0 || index >= arr.length) {
        return { ok: false, outcome: "NPC index out of range." };
      }

      arr[index] = { ...arr[index], ...edits };
      set({ [collection]: arr });
      return { ok: true, outcome: `Updated ${collection}[${index}].` };
    },

    // ─── Country Swap / Emigration ───────────────────────────────────────

    /**
     * Emigrates to a new country. Requires age 18+ and sufficient funds.
     * Without Golden Passport, destination is from a random shortlist.
     * @param {string} country - Target country name
     * @param {string} flag - Target country flag emoji
     * @param {string[]} [availableCountries] - Random shortlist (ignored if golden passport)
     * @returns {{ ok: boolean, outcome: string }}
     */
    emigrate: (country, flag, availableCountries) => {
      const state = get();

      if (state.age < 18) {
        return { ok: false, outcome: "Must be 18+ to emigrate." };
      }

      const emigrationCost = 5000 + rand(0, 5000);
      if (state.money < emigrationCost) {
        return { ok: false, outcome: `Can't afford emigration ($${emigrationCost}).` };
      }

      if (!state.goldenPassport && availableCountries && !availableCountries.includes(country)) {
        return { ok: false, outcome: "That country isn't available. Unlock Golden Passport for full access." };
      }

      // Visa denial chance — criminal record increases denial
      const criminalPenalty = (state.criminalRecord || []).length * 0.1;
      const denialChance = Math.min(0.4 + criminalPenalty, 0.8);
      if (!state.goldenPassport && Math.random() < denialChance) {
        return { ok: false, outcome: `Visa denied by ${country}. Try again next year.` };
      }

      set({
        country,
        flag: flag || state.flag,
        money: Math.round(state.money - emigrationCost),
        lifeMoments: [
          ...(state.lifeMoments || []),
          { age: state.age, text: `Emigrated to ${country} ${flag || ""}`, type: "emigration" },
        ],
      });

      return { ok: true, outcome: `Successfully emigrated to ${country}!` };
    },

    /**
     * Unlocks the Golden Passport — full country selection for emigration.
     */
    unlockGoldenPassport: () => {
      set({ goldenPassport: true });
    },

    // ─── Annual Tick ─────────────────────────────────────────────────────

    /**
     * Called each year by the main ageUp loop. Takes a snapshot for Time Machine.
     */
    timeMechanicsAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;

      const snapshot = _captureSnapshot(state);
      const snapshots = [...(state.snapshots || []), snapshot].slice(-TIME_MACHINE_MAX_REWIND);
      set({ snapshots });
    },
  };
}

// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Captures a minimal state snapshot for Time Machine rewind.
 * @param {Object} state - Current store state
 * @returns {Object} Snapshot of restorable fields
 */
function _captureSnapshot(state) {
  return {
    age: state.age,
    name: state.name,
    gender: state.gender,
    country: state.country,
    flag: state.flag,
    stats: { ...state.stats },
    money: state.money,
    wealth: state.wealth,
    karma: state.karma,
    career: state.career,
    education: state.education,
    relationship: state.relationship,
    partner: state.partner ? { ...state.partner } : null,
    parents: (state.parents || []).map((p) => ({ ...p })),
    children: (state.children || []).map((c) => ({ ...c })),
    friends: (state.friends || []).map((f) => ({ ...f })),
    possessions: (state.possessions || []).map((p) => ({ ...p })),
    eventLog: [...(state.eventLog || [])],
    usedEventIds: [...(state.usedEventIds || [])],
    lifeMoments: [...(state.lifeMoments || [])],
    isAlive: state.isAlive,
    causeOfDeath: state.causeOfDeath,
  };
}
