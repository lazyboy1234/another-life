/**
 * @file politics.js — Politics system for Another Life
 * @description Full political career simulation: run for office across 4 levels,
 * manage approval ratings, navigate scandals/bribes/impeachment, hold rallies/speeches,
 * pass laws, and build political legacy. Zustand slice factory.
 *
 * Usage: merge into root store via `...createPoliticsSlice(set, get)`
 *
 * ─── State Keys ──────────────────────────────────────────────────────────────
 * @property {object|null} politicalOffice - Current office {id, title, level, salary, ...} or null
 * @property {string|null} party - Current party id or null
 * @property {number} approvalRating - 0-100 overall approval
 * @property {object} issueApproval - Per-issue approval ratings
 * @property {number} campaignBudget - Money allocated to current/next campaign
 * @property {number} termsServed - Terms served at current office level
 * @property {number} yearsInTerm - Years into current 4-year term
 * @property {boolean} isImpeached - Whether character was impeached
 * @property {string[]} politicalScandals - Array of scandal ids on record
 * @property {number} bribesAccepted - Count of bribes taken (risk factor)
 * @property {object|null} currentOpponent - Generated opponent for election
 * @property {string|null} politicalPlatform - Primary issue focus
 * @property {boolean} isFamousPolitician - Governor+ grants famous politician status
 * @property {number} politicalLegacyScore - 0-100 legacy rating
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function runForOffice(officeId, partyId, platform, budget) → {ok, outcome, title, emoji}
 * @function holdRally(enthusiasm, budget) → {ok, outcome, title, emoji}
 * @function giveSpeech(tone, topic, medium) → {ok, outcome, title, emoji}
 * @function reviewLaw(decision) → {ok, outcome, title, emoji}
 * @function respondToBribe(accept) → {ok, outcome, title, emoji}
 * @function respondToScandal(response) → {ok, outcome, title, emoji}
 * @function setAgendaHours(allocation) → {ok, outcome, title, emoji}
 * @function resignOffice() → {ok, outcome, title, emoji}
 * @function politicsAnnualTick() → void (called by ageUp)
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

// ─── Data Tables ─────────────────────────────────────────────────────────────

/** @type {Array<{id: string, title: string, level: number, minAge: number, minEducation: string, minBudget: number, recBudget: number, salary: number, issues: string[], maxRallyBudget: number, termsAllowed: number}>} */
export const OFFICES = [
  { id: 'school_board', title: 'School Board Director', level: 1, minAge: 18, minEducation: 'high_school', minBudget: 10000, recBudget: 20000, salary: 45000, issues: ['economy', 'education', 'environment', 'social'], maxRallyBudget: 1000, termsAllowed: 2 },
  { id: 'mayor', title: 'Mayor', level: 2, minAge: 25, minEducation: 'high_school', minBudget: 50000, recBudget: 80000, salary: 95000, issues: ['economy', 'education', 'environment', 'social', 'crime', 'healthcare'], maxRallyBudget: 52000, termsAllowed: 2 },
  { id: 'governor', title: 'Governor', level: 3, minAge: 25, minEducation: 'bachelors_arts', minBudget: 1500000, recBudget: 3000000, salary: 180000, issues: ['economy', 'education', 'environment', 'social', 'crime', 'healthcare'], maxRallyBudget: 247000, termsAllowed: 2 },
  { id: 'president', title: 'President', level: 4, minAge: 35, minEducation: 'masters', minBudget: 5000000, recBudget: 15000000, salary: 400000, issues: ['economy', 'education', 'environment', 'social', 'crime', 'healthcare', 'foreign_policy', 'immigration', 'national_security'], maxRallyBudget: 2500000, termsAllowed: 2 },
];

/** @type {Array<{id: string, label: string, type: string, minLevel: number, budgetMultiplier: number}>} */
export const PARTIES = [
  { id: 'liberal', label: 'Liberal', type: 'major', minLevel: 2, budgetMultiplier: 1.0 },
  { id: 'conservative', label: 'Conservative', type: 'major', minLevel: 2, budgetMultiplier: 1.0 },
  { id: 'green', label: 'Green', type: 'minor', minLevel: 2, budgetMultiplier: 1.4 },
  { id: 'independent', label: 'Independent', type: 'minor', minLevel: 2, budgetMultiplier: 1.6 },
  { id: 'nationalist', label: 'Nationalist', type: 'fringe', minLevel: 4, budgetMultiplier: 2.5 },
  { id: 'libertarian', label: 'Libertarian', type: 'fringe', minLevel: 4, budgetMultiplier: 2.0 },
  { id: 'fascist', label: 'Fascist', type: 'fringe', minLevel: 4, budgetMultiplier: 4.0 },
];

/** @type {Array<{id: string, type: string, description: string, approvalHit: number, impeachable: boolean}>} */
export const POLITICAL_EVENTS = [
  { id: 'bribe_school_official', type: 'bribe', description: 'A school official offers you an envelope of cash.', approvalHit: 15, impeachable: true },
  { id: 'bribe_businessman', type: 'bribe', description: 'A wealthy businessman offers a generous "donation" for favorable policy.', approvalHit: 20, impeachable: true },
  { id: 'bribe_lobbyist', type: 'bribe', description: 'A lobbyist slides a briefcase across the table with a wink.', approvalHit: 25, impeachable: true },
  { id: 'scandal_drug_history', type: 'scandal', description: 'Your opponent reveals your past drug experimentation.', approvalHit: 12, impeachable: false },
  { id: 'scandal_affair', type: 'scandal', description: 'Photos surface of an extramarital affair.', approvalHit: 18, impeachable: false },
  { id: 'scandal_gambling', type: 'scandal', description: 'Records of your gambling addiction are leaked to the press.', approvalHit: 10, impeachable: false },
  { id: 'scandal_fame_income', type: 'scandal', description: 'You were caught earning money from fame activities while in office.', approvalHit: 22, impeachable: true },
  { id: 'scandal_corruption', type: 'scandal', description: 'An investigation reveals corrupt dealings with associates.', approvalHit: 30, impeachable: true },
  { id: 'intern_seduction', type: 'scenario', description: 'An intern makes a suggestive advance toward you.', approvalHit: 15, impeachable: false },
  { id: 'homeless_request', type: 'scenario', description: 'A homeless person asks you for help during a public appearance.', approvalHit: 0, impeachable: false },
  { id: 'budget_crisis', type: 'scenario', description: 'A budget shortfall forces you to choose between cutting education or healthcare.', approvalHit: 5, impeachable: false },
  { id: 'protest_response', type: 'scenario', description: 'Protesters gather outside your office demanding policy change.', approvalHit: 5, impeachable: false },
  { id: 'debate_insult', type: 'campaign', description: 'Your opponent hurls a personal insult during the debate.', approvalHit: 0, impeachable: false },
  { id: 'rumor_drugs', type: 'campaign', description: 'Your opponent spreads rumors about past drug use.', approvalHit: 8, impeachable: false },
  { id: 'rumor_fabricated', type: 'campaign', description: 'Your opponent spreads a completely fabricated rumor about you.', approvalHit: 5, impeachable: false },
  { id: 'policy_question', type: 'campaign', description: 'A journalist asks a tough policy question at a town hall.', approvalHit: 0, impeachable: false },
];

const SPEECH_TONES = ['alleviate_fears', 'brag', 'scare_public', 'spread_awareness'];
const SPEECH_MEDIA = ['public', 'livestream', 'radio', 'television'];
const RALLY_ENTHUSIASM = ['serious', 'energetic', 'maniacal'];

const OPPONENT_FIRST_NAMES = ['James', 'Sarah', 'Michael', 'Patricia', 'Robert', 'Linda', 'David', 'Maria', 'Thomas', 'Angela', 'Richard', 'Jennifer'];
const OPPONENT_LAST_NAMES = ['Thompson', 'Rodriguez', 'Chen', 'Williams', 'Patel', 'Johnson', 'Kim', 'Davis', 'Martinez', 'Wilson', 'Anderson', 'Taylor'];

const LAW_PROPOSALS = [
  'Increase minimum wage by 15%',
  'Ban single-use plastics in public buildings',
  'Mandate free school lunches for all students',
  'Reduce property taxes by 5%',
  'Expand public transit funding',
  'Require body cameras for all police officers',
  'Legalize recreational cannabis',
  'Implement universal pre-K education',
  'Cut corporate tax rate by 10%',
  'Ban assault-style weapons',
  'Force restaurants to serve donuts every Friday',
  'Ban dancing on social media',
  'Require all meetings to end 5 minutes early',
  'Mandate nap rooms in all workplaces',
];


// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Generate a random opponent for an election.
 * @param {object} office - The office being contested
 * @param {number} playerLevel - Player's current political level
 * @returns {object} opponent with name, party, smarts, money, ethics
 */
function generateOpponent(office, playerLevel) {
  const name = `${pick(OPPONENT_FIRST_NAMES)} ${pick(OPPONENT_LAST_NAMES)}`;
  const availableParties = PARTIES.filter((p) => p.minLevel <= office.level);
  const party = pick(availableParties);
  const levelBonus = office.level * 10;
  return {
    name,
    party: party.id,
    smarts: clamp(rand(30, 60) + levelBonus),
    money: clamp(rand(20, 50) + levelBonus),
    ethics: clamp(rand(15, 80)),
    platform: pick(office.issues),
  };
}

/**
 * Calculate election win probability.
 * @param {object} state - Full game state
 * @param {object} office - Target office
 * @param {number} budget - Campaign budget spent
 * @param {object} opponent - Generated opponent
 * @returns {number} probability 0-1
 */
function calcElectionChance(state, office, budget, opponent) {
  const budgetRatio = Math.min(budget / office.recBudget, 2.0);
  const budgetScore = budgetRatio * 0.30;
  const smartsScore = (state.stats.smarts / 100) * 0.15;
  const looksScore = (state.stats.looks / 100) * 0.10;
  const fameScore = ((state.fame || 0) / 100) * 0.15;
  const partyObj = PARTIES.find((p) => p.id === state.party);
  const partyScore = partyObj && partyObj.type === 'major' ? 0.10 : partyObj && partyObj.type === 'minor' ? 0.05 : 0.0;
  const cleanRecord = state.politicalScandals.length === 0 ? 0.10 : Math.max(0, 0.10 - state.politicalScandals.length * 0.03);
  const experienceBonus = state.politicalOffice ? 0.05 : 0;
  const opponentPenalty = (opponent.smarts + opponent.money) / 200 * 0.15;
  const raw = budgetScore + smartsScore + looksScore + fameScore + partyScore + cleanRecord + experienceBonus - opponentPenalty;
  return clamp(raw, 0.05, 0.92);
}

/**
 * Build default issue approval object for an office.
 * @param {string[]} issues - Issue category ids
 * @returns {object} map of issue → 50
 */
function defaultIssueApproval(issues) {
  const obj = {};
  for (const issue of issues) {
    obj[issue] = 50;
  }
  return obj;
}


// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the politics zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {object} State + actions for politics system
 */
export function createPoliticsSlice(set, get) {
  return {
    // ─── Politics State ──────────────────────────────────────────────────────
    politicalOffice: null,
    party: null,
    approvalRating: 50,
    issueApproval: {},
    campaignBudget: 0,
    termsServed: 0,
    yearsInTerm: 0,
    isImpeached: false,
    politicalScandals: [],
    bribesAccepted: 0,
    currentOpponent: null,
    politicalPlatform: null,
    isFamousPolitician: false,
    politicalLegacyScore: 0,
    agendaAllocation: {},
    pendingLaw: null,
    pendingBribe: null,
    pendingScenario: null,

    // ─── Actions ─────────────────────────────────────────────────────────────

    /**
     * Run for a political office.
     * @param {string} officeId - Office to run for
     * @param {string} partyId - Party to run under (null for school_board)
     * @param {string} platform - Primary issue focus
     * @param {number} budget - Campaign budget to spend
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    runForOffice: (officeId, partyId, platform, budget) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.politicalOffice) return { ok: false, reason: 'Already holding office. Resign first.' };
      if (state.isImpeached) return { ok: false, reason: 'You were impeached and cannot run again.' };

      const office = OFFICES.find((o) => o.id === officeId);
      if (!office) return { ok: false, reason: 'Unknown office.' };

      if (state.age < office.minAge) return { ok: false, reason: `Must be at least ${office.minAge} years old.` };

      const eduCheck = office.minEducation;
      if (eduCheck && !(state.completedEducation || []).includes(eduCheck)) {
        return { ok: false, reason: `Requires ${eduCheck} education.` };
      }

      if (budget < office.minBudget) return { ok: false, reason: `Minimum campaign budget is $${office.minBudget.toLocaleString()}.` };
      if ((state.money || 0) < budget) return { ok: false, reason: 'Cannot afford this campaign budget.' };

      if (office.level >= 2 && !partyId) return { ok: false, reason: 'Must select a party for this office.' };
      if (partyId) {
        const partyObj = PARTIES.find((p) => p.id === partyId);
        if (!partyObj) return { ok: false, reason: 'Unknown party.' };
        if (partyObj.minLevel > office.level) return { ok: false, reason: `${partyObj.label} party not available at this level.` };
        const effectiveBudget = budget / partyObj.budgetMultiplier;
        if (effectiveBudget < office.minBudget) return { ok: false, reason: `${partyObj.label} requires higher budget (${partyObj.budgetMultiplier}x multiplier).` };
      }

      const opponent = generateOpponent(office, office.level);
      const winProb = calcElectionChance({ ...state, party: partyId }, office, budget, opponent);
      const won = chance(winProb);

      const newMoney = Math.round((state.money || 0) - budget);

      if (!won) {
        set({
          money: newMoney,
          currentOpponent: null,
          stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(5, 12)) },
        });
        return { ok: true, outcome: `You lost the election for ${office.title} to ${opponent.name}. Campaign budget of $${budget.toLocaleString()} is gone.`, title: 'Election Lost', emoji: '😞' };
      }

      const isFamous = office.level >= 3;
      set({
        money: newMoney,
        politicalOffice: office,
        party: partyId,
        politicalPlatform: platform || pick(office.issues),
        approvalRating: 55,
        issueApproval: defaultIssueApproval(office.issues),
        termsServed: 0,
        yearsInTerm: 0,
        currentOpponent: null,
        isFamousPolitician: isFamous || state.isFamousPolitician,
        agendaAllocation: defaultIssueApproval(office.issues),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(10, 20)) },
      });
      return { ok: true, outcome: `You won the election for ${office.title}! Salary: $${office.salary.toLocaleString()}/yr.`, title: 'Election Won!', emoji: '🏛️' };
    },

    /**
     * Hold a political rally.
     * @param {string} enthusiasm - 'serious' | 'energetic' | 'maniacal'
     * @param {number} budget - Rally budget
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    holdRally: (enthusiasm, budget) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.politicalOffice) return { ok: false, reason: 'Not in office.' };

      if (!RALLY_ENTHUSIASM.includes(enthusiasm)) return { ok: false, reason: 'Invalid enthusiasm level.' };
      if (budget > state.politicalOffice.maxRallyBudget) return { ok: false, reason: `Max rally budget for ${state.politicalOffice.title} is $${state.politicalOffice.maxRallyBudget.toLocaleString()}.` };
      if ((state.money || 0) < budget) return { ok: false, reason: 'Cannot afford this rally.' };

      const enthIdx = RALLY_ENTHUSIASM.indexOf(enthusiasm);
      const budgetRatio = budget / state.politicalOffice.maxRallyBudget;
      const baseGain = (enthIdx + 1) * 2 + Math.round(budgetRatio * 5);
      const backfireRisk = enthusiasm === 'maniacal' ? 0.2 : enthusiasm === 'energetic' ? 0.05 : 0;
      const backfired = chance(backfireRisk);

      const approvalDelta = backfired ? -rand(3, 8) : rand(1, baseGain);
      const newApproval = clamp(state.approvalRating + approvalDelta);

      set({
        money: Math.round((state.money || 0) - budget),
        approvalRating: newApproval,
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + (backfired ? -3 : 2)) },
      });

      if (backfired) {
        return { ok: true, outcome: `Your ${enthusiasm} rally backfired. The crowd turned hostile. Approval: ${newApproval}%.`, title: 'Rally Backfired', emoji: '😬' };
      }
      return { ok: true, outcome: `Your ${enthusiasm} rally energized supporters! Approval: ${newApproval}%.`, title: 'Rally Success', emoji: '📣' };
    },

    /**
     * Give a political speech.
     * @param {string} tone - Speech tone
     * @param {string} topic - Issue category to address
     * @param {string} medium - Delivery medium
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    giveSpeech: (tone, topic, medium) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.politicalOffice) return { ok: false, reason: 'Not in office.' };

      if (!SPEECH_TONES.includes(tone)) return { ok: false, reason: 'Invalid speech tone.' };
      if (!state.politicalOffice.issues.includes(topic)) return { ok: false, reason: 'Topic not relevant to your office.' };
      if (!SPEECH_MEDIA.includes(medium)) return { ok: false, reason: 'Invalid medium.' };

      const safeTones = ['alleviate_fears', 'spread_awareness'];
      const isSafe = safeTones.includes(tone);
      const mediumBonus = SPEECH_MEDIA.indexOf(medium);
      const baseEffect = isSafe ? rand(2, 6) : rand(-4, 8);
      const totalEffect = baseEffect + mediumBonus;

      const newIssueApproval = { ...state.issueApproval };
      newIssueApproval[topic] = clamp((newIssueApproval[topic] || 50) + totalEffect);

      const issues = Object.values(newIssueApproval);
      const newOverall = Math.round(issues.reduce((a, b) => a + b, 0) / issues.length);

      set({
        issueApproval: newIssueApproval,
        approvalRating: newOverall,
      });

      const direction = totalEffect >= 0 ? 'well-received' : 'poorly received';
      return { ok: true, outcome: `Your speech on ${topic} was ${direction}. ${topic} approval: ${newIssueApproval[topic]}%.`, title: 'Speech Given', emoji: '🎤' };
    },


    /**
     * Pass or veto a pending law.
     * @param {'pass'|'veto'} decision
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    reviewLaw: (decision) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.politicalOffice) return { ok: false, reason: 'Not in office.' };
      if (state.politicalOffice.level < 2) return { ok: false, reason: 'Law review available at Mayor level and above.' };
      if (!state.pendingLaw) return { ok: false, reason: 'No pending law to review.' };

      const publicFavor = chance(0.5);
      const aligned = (decision === 'pass' && publicFavor) || (decision === 'veto' && !publicFavor);
      const delta = aligned ? rand(2, 6) : -rand(2, 6);
      const newApproval = clamp(state.approvalRating + delta);

      set({
        approvalRating: newApproval,
        pendingLaw: null,
      });

      const verb = decision === 'pass' ? 'passed' : 'vetoed';
      const reaction = aligned ? 'The public approves.' : 'The public is unhappy with your decision.';
      return { ok: true, outcome: `You ${verb} "${state.pendingLaw}". ${reaction} Approval: ${newApproval}%.`, title: `Law ${verb.charAt(0).toUpperCase() + verb.slice(1)}`, emoji: '⚖️' };
    },

    /**
     * Respond to a bribe offer.
     * @param {boolean} accept - Whether to accept the bribe
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    respondToBribe: (accept) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.politicalOffice) return { ok: false, reason: 'Not in office.' };
      if (!state.pendingBribe) return { ok: false, reason: 'No pending bribe offer.' };

      const bribeAmount = state.pendingBribe.amount;

      if (!accept) {
        set({ pendingBribe: null });
        return { ok: true, outcome: `You declined the bribe of $${bribeAmount.toLocaleString()}. Your integrity remains intact.`, title: 'Bribe Declined', emoji: '🛡️' };
      }

      const caught = chance(0.35);
      const newBribes = state.bribesAccepted + 1;

      if (caught) {
        set({
          pendingBribe: null,
          bribesAccepted: newBribes,
          isImpeached: true,
          politicalOffice: null,
          approvalRating: 0,
          issueApproval: {},
          termsServed: 0,
          yearsInTerm: 0,
          politicalScandals: [...state.politicalScandals, 'bribe_caught'],
          money: Math.round((state.money || 0) + bribeAmount),
          stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(20, 35)) },
        });
        return { ok: true, outcome: `You accepted $${bribeAmount.toLocaleString()} but were CAUGHT. You have been impeached and removed from office.`, title: 'Impeached!', emoji: '⚠️' };
      }

      set({
        pendingBribe: null,
        bribesAccepted: newBribes,
        money: Math.round((state.money || 0) + bribeAmount),
      });
      return { ok: true, outcome: `You quietly pocketed $${bribeAmount.toLocaleString()}. No one noticed... for now.`, title: 'Bribe Accepted', emoji: '💵' };
    },

    /**
     * Respond to a scandal or scenario event.
     * @param {'deny'|'confirm'|'ignore'|'counter'|'report'|'give_in'} response
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    respondToScandal: (response) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.pendingScenario) return { ok: false, reason: 'No pending scenario.' };

      const event = state.pendingScenario;
      let approvalDelta = 0;
      let outcome = '';

      if (event.type === 'scenario' && event.id === 'intern_seduction') {
        if (response === 'report' || response === 'deny' || response === 'ignore') {
          approvalDelta = rand(3, 8);
          outcome = 'You handled the situation professionally. The public respects your integrity.';
        } else {
          approvalDelta = -event.approvalHit;
          outcome = 'You gave in to temptation. Word got out and your approval tanked.';
          set({ politicalScandals: [...state.politicalScandals, event.id] });
        }
      } else if (event.type === 'scandal' || event.type === 'campaign') {
        if (response === 'deny' && event.id.includes('fabricated')) {
          approvalDelta = rand(2, 5);
          outcome = 'You denied the false rumor convincingly. The public believes you.';
        } else if (response === 'deny') {
          approvalDelta = chance(0.6) ? rand(1, 4) : -rand(2, 5);
          outcome = approvalDelta >= 0 ? 'Your denial was accepted by most.' : 'Your denial fell flat. Some doubt remains.';
        } else if (response === 'confirm') {
          approvalDelta = -event.approvalHit;
          outcome = 'You admitted the truth. The public is disappointed.';
          set({ politicalScandals: [...state.politicalScandals, event.id] });
        } else if (response === 'counter') {
          approvalDelta = chance(0.4) ? rand(3, 8) : -rand(5, 12);
          outcome = approvalDelta >= 0 ? 'Your counter-attack worked brilliantly!' : 'Your counter-attack backfired spectacularly.';
        } else {
          approvalDelta = -Math.round(event.approvalHit * 0.5);
          outcome = 'You ignored it. The story faded but left a mark.';
        }
      } else {
        approvalDelta = response === 'ignore' ? -rand(1, 3) : rand(1, 5);
        outcome = approvalDelta >= 0 ? 'You handled the situation well.' : 'Your response was seen as indifferent.';
      }

      const newApproval = clamp(state.approvalRating + approvalDelta);
      set({
        approvalRating: newApproval,
        pendingScenario: null,
      });
      return { ok: true, outcome: `${outcome} Approval: ${newApproval}%.`, title: 'Scenario Resolved', emoji: '📰' };
    },

    /**
     * Set weekly agenda hour allocation across issues.
     * @param {object} allocation - Map of issue → hours (should sum to 40+)
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    setAgendaHours: (allocation) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.politicalOffice) return { ok: false, reason: 'Not in office.' };

      const totalHours = Object.values(allocation).reduce((a, b) => a + b, 0);
      if (totalHours < 20) return { ok: false, reason: 'Must allocate at least 20 hours per week.' };

      set({ agendaAllocation: allocation });
      const overtime = totalHours > 40 ? ' Working overtime will help approval but hurt health.' : '';
      return { ok: true, outcome: `Agenda set: ${totalHours} hours/week across ${Object.keys(allocation).length} issues.${overtime}`, title: 'Agenda Updated', emoji: '📋' };
    },

    /**
     * Resign from current political office.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    resignOffice: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.politicalOffice) return { ok: false, reason: 'Not in office.' };

      const oldTitle = state.politicalOffice.title;
      set({
        politicalOffice: null,
        approvalRating: 50,
        issueApproval: {},
        yearsInTerm: 0,
        agendaAllocation: {},
        pendingLaw: null,
        pendingBribe: null,
        pendingScenario: null,
      });
      return { ok: true, outcome: `You resigned as ${oldTitle}. You are now a private citizen.`, title: 'Resigned', emoji: '🚪' };
    },


    /**
     * Annual tick for politics system — called by ageUp.
     * Handles salary, approval drift, term progression, random events, and impeachment checks.
     */
    politicsAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;
      if (!state.politicalOffice) return;

      let moneyDelta = state.politicalOffice.salary;
      let approvalDelta = 0;
      let happDelta = 0;
      let healthDelta = 0;
      let newYearsInTerm = state.yearsInTerm + 1;
      let newTermsServed = state.termsServed;
      let newOffice = state.politicalOffice;
      let newPendingLaw = null;
      let newPendingBribe = null;
      let newPendingScenario = null;
      let newLegacy = state.politicalLegacyScore;

      // ── Agenda-driven approval drift ─────────────────────────────────────
      const agenda = state.agendaAllocation || {};
      const totalHours = Object.values(agenda).reduce((a, b) => a + b, 0);
      if (totalHours >= 40) {
        approvalDelta += rand(1, 3);
      } else if (totalHours < 30) {
        approvalDelta -= rand(2, 5);
      }
      if (totalHours > 55) {
        healthDelta -= rand(1, 3);
      }

      // ── Per-issue approval drift based on agenda hours ───────────────────
      const newIssueApproval = { ...state.issueApproval };
      for (const issue of state.politicalOffice.issues) {
        const hours = agenda[issue] || 0;
        const drift = hours >= 8 ? rand(1, 3) : hours >= 4 ? rand(-1, 1) : -rand(1, 4);
        newIssueApproval[issue] = clamp((newIssueApproval[issue] || 50) + drift);
      }

      // ── Random event generation ──────────────────────────────────────────
      if (chance(0.3) && state.politicalOffice.level >= 2) {
        newPendingLaw = pick(LAW_PROPOSALS);
      }

      if (chance(0.15)) {
        const bribeEvents = POLITICAL_EVENTS.filter((e) => e.type === 'bribe');
        const bribeEvent = pick(bribeEvents);
        const bribeAmount = state.politicalOffice.level === 1 ? rand(500, 5000) :
          state.politicalOffice.level === 2 ? rand(5000, 50000) :
          state.politicalOffice.level === 3 ? rand(50000, 500000) :
          rand(500000, 5000000);
        newPendingBribe = { ...bribeEvent, amount: bribeAmount };
      }

      if (chance(0.25)) {
        const scenarios = POLITICAL_EVENTS.filter((e) => e.type === 'scenario' || e.type === 'scandal');
        newPendingScenario = pick(scenarios);
      }

      // ── Impeachment check for past bribes ────────────────────────────────
      if (state.bribesAccepted > 0 && chance(state.bribesAccepted * 0.08)) {
        set({
          isImpeached: true,
          politicalOffice: null,
          approvalRating: 0,
          issueApproval: {},
          termsServed: 0,
          yearsInTerm: 0,
          politicalScandals: [...state.politicalScandals, 'delayed_bribe_caught'],
          stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(25, 40)) },
          pendingLaw: null,
          pendingBribe: null,
          pendingScenario: null,
        });
        return;
      }

      // ── Term end check ───────────────────────────────────────────────────
      if (newYearsInTerm >= 4) {
        newTermsServed += 1;
        if (newTermsServed >= state.politicalOffice.termsAllowed) {
          newOffice = null;
          happDelta += rand(3, 8);
          newLegacy = clamp(newLegacy + rand(5, 15));
        } else {
          newYearsInTerm = 0;
        }
      }

      // ── Legacy growth while in office ────────────────────────────────────
      if (newOffice && newOffice.level >= 3) {
        newLegacy = clamp(newLegacy + rand(1, 3));
      }

      // ── Natural approval decay toward 50 ─────────────────────────────────
      const currentApproval = state.approvalRating;
      if (currentApproval > 60) approvalDelta -= rand(0, 2);
      if (currentApproval < 40) approvalDelta += rand(0, 2);

      // ── Compute final overall from issues ────────────────────────────────
      const issueVals = Object.values(newIssueApproval);
      const issueAvg = issueVals.length > 0 ? Math.round(issueVals.reduce((a, b) => a + b, 0) / issueVals.length) : state.approvalRating;
      const finalApproval = clamp(issueAvg + approvalDelta);

      set({
        money: Math.round((state.money || 0) + moneyDelta),
        approvalRating: finalApproval,
        issueApproval: newIssueApproval,
        yearsInTerm: newOffice ? newYearsInTerm : 0,
        termsServed: newTermsServed,
        politicalOffice: newOffice,
        politicalLegacyScore: newLegacy,
        pendingLaw: newPendingLaw,
        pendingBribe: newPendingBribe,
        pendingScenario: newPendingScenario,
        stats: {
          ...state.stats,
          happiness: clamp(state.stats.happiness + happDelta),
          health: clamp(state.stats.health + healthDelta),
        },
      });
    },
  };
}
