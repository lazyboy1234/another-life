/**
 * @file education.js — Deep education system for Another Life
 * @description Full education simulation: K-12 pipeline, university majors, graduate/professional
 * schools, scholarships, fraternities/sororities, GED, clubs, cliques, and annual academic tick.
 * Exports a zustand slice factory (createEducationSlice) plus static data tables.
 *
 * Usage: merge into the root store via `...createEducationSlice(set, get)`
 *
 * ─── State Keys (prefixed `eduDeep` to avoid collision with legacy `education` / `EDUCATION_LEVELS`) ───
 * @property {string|null} eduDeepCurrentSchool - elementary|middle|high|community_college|university|graduate|business|law|medical|dental|nursing|pharmacy|veterinary
 * @property {number} eduDeepYearsCompleted - Years finished in current school
 * @property {number} eduDeepYearsRemaining - Years left in current enrollment
 * @property {number} eduDeepGrades - 0-100 grade bar
 * @property {number} eduDeepSmarts - 0-100 smarts stat (mirrors/supplements stats.smarts)
 * @property {string|null} eduDeepMajor - Selected university major
 * @property {string} eduDeepDegreeHighest - none|ged|high_school|community_college|bachelors|masters|mba|jd|md|dds|pharmd|dvm|dnp
 * @property {string|null} eduDeepScholarship - academic|athletic|null
 * @property {string|null} eduDeepTuitionMethod - scholarship|parents|loan|cash|free|null
 * @property {number} eduDeepStudentLoanBalance - Outstanding loan debt
 * @property {string|null} eduDeepFratSorority - Greek org name or null
 * @property {boolean} eduDeepExpelled - Whether expelled
 * @property {boolean} eduDeepDroppedOut - Whether dropped out
 * @property {boolean} eduDeepHasGed - Whether GED obtained
 * @property {string[]} eduDeepClubs - Joined clubs
 * @property {string|null} eduDeepClique - Current clique
 * @property {number} eduDeepPopularity - 0-100
 * @property {number} eduDeepAthleticism - 0-100
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function eduStudyHarder() → {ok, outcome, title, emoji}
 * @function eduDropOut() → {ok, outcome, title, emoji}
 * @function eduApplyUniversity(major) → {ok, outcome, title, emoji}
 * @function eduApplyGraduateSchool(type) → {ok, outcome, title, emoji}
 * @function eduApplyCommunityCollege() → {ok, outcome, title, emoji}
 * @function eduRushGreekOrg() → {ok, outcome, title, emoji}
 * @function eduGetGed() → {ok, outcome, title, emoji}
 * @function eduJoinClub(clubName) → {ok, outcome, title, emoji}
 * @function eduJoinClique(cliqueName) → {ok, outcome, title, emoji}
 * @function eduReturnToSchool(level) → {ok, outcome, title, emoji}
 * @function eduAnnualTick() → void (called by ageUp)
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

export const SUBJECTS = [
  { id: 'math', label: 'Mathematics' },
  { id: 'science', label: 'Science' },
  { id: 'english', label: 'English' },
  { id: 'history', label: 'History' },
  { id: 'art', label: 'Art' },
  { id: 'music', label: 'Music' },
  { id: 'pe', label: 'Physical Education' },
  { id: 'foreign_language', label: 'Foreign Language' },
];

export const MAJORS = [
  { id: 'accounting', label: 'Accounting', graduate: true, business: true, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'anthropology', label: 'Anthropology', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'archaeology', label: 'Archaeology', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'architecture', label: 'Architecture', graduate: false, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'art_history', label: 'Art History', graduate: false, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'biology', label: 'Biology', graduate: true, business: false, law: false, medical: true, dental: true, nursing: false, pharmacy: true, veterinary: true },
  { id: 'chemistry', label: 'Chemistry', graduate: true, business: false, law: false, medical: true, dental: true, nursing: false, pharmacy: true, veterinary: true },
  { id: 'communications', label: 'Communications', graduate: false, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'computer_science', label: 'Computer Science', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'criminal_justice', label: 'Criminal Justice', graduate: true, business: false, law: true, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'dance', label: 'Dance', graduate: false, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'economics', label: 'Economics', graduate: true, business: true, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'education', label: 'Education', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'engineering', label: 'Engineering', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'english', label: 'English', graduate: true, business: true, law: true, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'finance', label: 'Finance', graduate: true, business: true, law: true, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'graphic_design', label: 'Graphic Design', graduate: false, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'history', label: 'History', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'information_systems', label: 'Information Systems', graduate: true, business: true, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'journalism', label: 'Journalism', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'marketing', label: 'Marketing', graduate: true, business: true, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'mathematics', label: 'Mathematics', graduate: true, business: true, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'music', label: 'Music', graduate: true, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'nursing', label: 'Nursing', graduate: false, business: false, law: false, medical: true, dental: true, nursing: true, pharmacy: false, veterinary: false },
  { id: 'philosophy', label: 'Philosophy', graduate: true, business: false, law: true, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'physics', label: 'Physics', graduate: true, business: false, law: false, medical: true, dental: true, nursing: false, pharmacy: true, veterinary: true },
  { id: 'political_science', label: 'Political Science', graduate: true, business: false, law: true, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'psychology', label: 'Psychology', graduate: true, business: false, law: false, medical: true, dental: false, nursing: false, pharmacy: false, veterinary: false },
  { id: 'religious_studies', label: 'Religious Studies', graduate: false, business: false, law: false, medical: false, dental: false, nursing: false, pharmacy: false, veterinary: false },
];

export const SCHOOL_DURATIONS = {
  elementary: 5,
  middle: 3,
  high: 4,
  community_college: 2,
  university: 4,
  graduate: 2,
  business: 2,
  nursing: 2,
  law: 4,
  dental: 4,
  pharmacy: 4,
  veterinary: 4,
  medical: 7,
};

export const SCHOLARSHIPS = [
  { id: 'academic', label: 'Academic Scholarship', minSmarts: 90, minGrades: 85, requiresClub: true },
  { id: 'athletic', label: 'Athletic Scholarship', minAthleticism: 80, requiresSportsClub: true },
];

export const SCHOOL_TUITION = {
  community_college: 0,
  university: 80000,
  graduate: 60000,
  business: 90000,
  law: 150000,
  dental: 200000,
  nursing: 50000,
  pharmacy: 160000,
  veterinary: 180000,
  medical: 280000,
};

export const CLUBS = [
  { id: 'debate', label: 'Debate Club', isSport: false, minAthleticism: 0, hoursPerWeek: 5 },
  { id: 'drama', label: 'Drama Club', isSport: false, minAthleticism: 0, hoursPerWeek: 6 },
  { id: 'chess', label: 'Chess Club', isSport: false, minAthleticism: 0, hoursPerWeek: 4 },
  { id: 'band', label: 'Band', isSport: false, minAthleticism: 0, hoursPerWeek: 6 },
  { id: 'art_club', label: 'Art Club', isSport: false, minAthleticism: 0, hoursPerWeek: 4 },
  { id: 'student_council', label: 'Student Council', isSport: false, minAthleticism: 0, hoursPerWeek: 5 },
  { id: 'football', label: 'Football', isSport: true, minAthleticism: 50, hoursPerWeek: 10 },
  { id: 'basketball', label: 'Basketball', isSport: true, minAthleticism: 45, hoursPerWeek: 8 },
  { id: 'soccer', label: 'Soccer', isSport: true, minAthleticism: 40, hoursPerWeek: 8 },
  { id: 'track', label: 'Track & Field', isSport: true, minAthleticism: 40, hoursPerWeek: 7 },
  { id: 'swimming', label: 'Swimming', isSport: true, minAthleticism: 45, hoursPerWeek: 8 },
  { id: 'baseball', label: 'Baseball', isSport: true, minAthleticism: 40, hoursPerWeek: 8 },
];

export const CLIQUES = [
  { id: 'popular', label: 'Popular Kids', minPopularity: 60, minLooks: 50, minSmarts: 0 },
  { id: 'nerds', label: 'Nerds', minPopularity: 0, minLooks: 0, minSmarts: 60 },
  { id: 'jocks', label: 'Jocks', minPopularity: 30, minLooks: 30, minSmarts: 0, requiresSportsClub: true },
  { id: 'goths', label: 'Goths', minPopularity: 0, minLooks: 0, minSmarts: 0 },
  { id: 'loners', label: 'Loners', minPopularity: 0, minLooks: 0, minSmarts: 0 },
  { id: 'troublemakers', label: 'Troublemakers', minPopularity: 20, minLooks: 0, minSmarts: 0 },
];

const FRATERNITIES = [
  'Alpha Sigma Phi', 'Beta Theta Pi', 'Delta Tau Delta', 'Kappa Sigma',
  'Lambda Chi Alpha', 'Phi Delta Theta', 'Sigma Chi', 'Sigma Nu',
];

const SORORITIES = [
  'Alpha Chi Omega', 'Alpha Delta Pi', 'Chi Omega', 'Delta Delta Delta',
  'Delta Gamma', 'Gamma Phi Beta', 'Kappa Alpha Theta', 'Kappa Kappa Gamma',
];

const GREEK_TRIVIA = [
  { q: 'Who is the Greek god of the sea?', a: 'poseidon' },
  { q: 'Who is the Greek goddess of wisdom?', a: 'athena' },
  { q: 'What is the home of the Greek gods?', a: 'olympus' },
  { q: 'Who flew too close to the sun?', a: 'icarus' },
  { q: 'Who is the king of the Greek gods?', a: 'zeus' },
  { q: 'Who guards the underworld?', a: 'cerberus' },
  { q: 'Who is the Greek god of war?', a: 'ares' },
  { q: 'What river do souls cross to reach the underworld?', a: 'styx' },
];

const DEGREE_MAP = {
  high: 'high_school',
  community_college: 'community_college',
  university: 'bachelors',
  graduate: 'masters',
  business: 'mba',
  law: 'jd',
  medical: 'md',
  dental: 'dds',
  nursing: 'dnp',
  pharmacy: 'pharmd',
  veterinary: 'dvm',
};

const GRAD_SCHOOL_MAJOR_KEY = {
  graduate: 'graduate',
  business: 'business',
  law: 'law',
  medical: 'medical',
  dental: 'dental',
  nursing: 'nursing',
  pharmacy: 'pharmacy',
  veterinary: 'veterinary',
};

const GRAD_SMARTS_MIN = {
  graduate: 60,
  business: 55,
  law: 65,
  medical: 90,
  dental: 80,
  nursing: 55,
  pharmacy: 75,
  veterinary: 80,
};

// ─── Slice Factory ───────────────────────────────────────────────────────────

export function createEducationSlice(set, get) {
  return {
    // ─── Education State ───────────────────────────────────────────────────
    eduDeepCurrentSchool: null,
    eduDeepYearsCompleted: 0,
    eduDeepYearsRemaining: 0,
    eduDeepGrades: 70,
    eduDeepSmarts: 50,
    eduDeepMajor: null,
    eduDeepDegreeHighest: 'none',
    eduDeepScholarship: null,
    eduDeepTuitionMethod: null,
    eduDeepStudentLoanBalance: 0,
    eduDeepFratSorority: null,
    eduDeepExpelled: false,
    eduDeepDroppedOut: false,
    eduDeepHasGed: false,
    eduDeepClubs: [],
    eduDeepClique: null,
    eduDeepPopularity: 30,
    eduDeepAthleticism: 30,

    // ─── Actions ─────────────────────────────────────────────────────────────

    eduStudyHarder: () => {
      const state = get();
      if (!state.eduDeepCurrentSchool) return { ok: false, reason: 'Not enrolled in school.' };

      const smartsBonus = state.eduDeepSmarts / 50;
      const gradeGain = rand(5, 12) + Math.round(smartsBonus);

      set({
        eduDeepGrades: clamp(state.eduDeepGrades + gradeGain),
        eduDeepSmarts: clamp(state.eduDeepSmarts + rand(1, 3)),
      });
      return { ok: true, outcome: `You studied hard and your grades improved by ${gradeGain}%.`, title: 'Studied Hard', emoji: '📚' };
    },

    eduDropOut: () => {
      const state = get();
      if (!state.eduDeepCurrentSchool) return { ok: false, reason: 'Not enrolled in school.' };

      const school = state.eduDeepCurrentSchool;
      if (['elementary', 'middle'].includes(school)) return { ok: false, reason: 'Cannot drop out at this age.' };
      if (school === 'high' && (state.age || 0) < 16) return { ok: false, reason: 'Too young to legally drop out.' };

      set({
        eduDeepCurrentSchool: null,
        eduDeepYearsCompleted: 0,
        eduDeepYearsRemaining: 0,
        eduDeepDroppedOut: true,
        eduDeepMajor: null,
        eduDeepScholarship: null,
        eduDeepTuitionMethod: null,
        eduDeepClubs: [],
        eduDeepClique: null,
      });
      return { ok: true, outcome: `You dropped out of ${school.replace('_', ' ')}. No diploma earned.`, title: 'Dropped Out', emoji: '🚪' };
    },

    eduApplyUniversity: (major) => {
      const state = get();
      if (state.eduDeepCurrentSchool) return { ok: false, reason: 'Already enrolled in school.' };

      const hasDiploma = state.eduDeepDegreeHighest === 'high_school' || state.eduDeepDegreeHighest === 'ged' || state.eduDeepHasGed;
      const hasCommunity = state.eduDeepDegreeHighest === 'community_college';
      if (!hasDiploma && !hasCommunity) return { ok: false, reason: 'Requires high school diploma, GED, or community college degree.' };

      const majorObj = MAJORS.find((m) => m.id === major);
      if (!majorObj) return { ok: false, reason: 'Unknown major.' };

      const acceptChance = 0.3 + (state.eduDeepSmarts / 200) + (state.eduDeepGrades / 200);
      if (!chance(clamp(acceptChance, 0.1, 0.9))) {
        return { ok: true, outcome: 'Your university application was rejected. Try community college first.', title: 'Application Rejected', emoji: '❌' };
      }

      const tuition = SCHOOL_TUITION.university;
      let method = null;
      const acadScholarship = state.eduDeepSmarts >= 90 && state.eduDeepGrades >= 85 && state.eduDeepClubs.length > 0;
      const athScholarship = state.eduDeepAthleticism >= 80 && state.eduDeepClubs.some((c) => CLUBS.find((cl) => cl.id === c && cl.isSport));

      if (acadScholarship && chance(0.7)) {
        method = 'scholarship';
        set({ eduDeepScholarship: 'academic' });
      } else if (athScholarship && chance(0.6)) {
        method = 'scholarship';
        set({ eduDeepScholarship: 'athletic' });
      } else {
        method = 'loan';
        set({ eduDeepStudentLoanBalance: state.eduDeepStudentLoanBalance + tuition });
      }

      set({
        eduDeepCurrentSchool: 'university',
        eduDeepYearsCompleted: 0,
        eduDeepYearsRemaining: SCHOOL_DURATIONS.university,
        eduDeepMajor: major,
        eduDeepTuitionMethod: method,
        eduDeepGrades: clamp(state.eduDeepGrades - rand(0, 10), 40, 100),
      });
      return { ok: true, outcome: `Accepted to university! Major: ${majorObj.label}. Tuition via ${method}. 4 years to go.`, title: 'University Accepted', emoji: '🏛️' };
    },

    eduApplyGraduateSchool: (type) => {
      const state = get();
      if (state.eduDeepCurrentSchool) return { ok: false, reason: 'Already enrolled in school.' };
      if (state.eduDeepDegreeHighest === 'none' || state.eduDeepDegreeHighest === 'high_school' || state.eduDeepDegreeHighest === 'ged' || state.eduDeepDegreeHighest === 'community_college') {
        return { ok: false, reason: 'Requires at least a bachelor\'s degree.' };
      }

      const majorKey = GRAD_SCHOOL_MAJOR_KEY[type];
      if (!majorKey) return { ok: false, reason: 'Unknown graduate school type.' };

      const smartsMin = GRAD_SMARTS_MIN[type] || 60;
      if (state.eduDeepSmarts < smartsMin) return { ok: false, reason: `Requires at least ${smartsMin} smarts.` };

      if (state.eduDeepMajor) {
        const majorObj = MAJORS.find((m) => m.id === state.eduDeepMajor);
        if (majorObj && !majorObj[majorKey]) {
          return { ok: false, reason: `Your major (${majorObj.label}) does not qualify for ${type} school.` };
        }
      }

      const acceptChance = 0.25 + (state.eduDeepSmarts / 200) + (state.eduDeepGrades / 300);
      if (!chance(clamp(acceptChance, 0.1, 0.85))) {
        return { ok: true, outcome: `Your ${type} school application was rejected.`, title: 'Application Rejected', emoji: '❌' };
      }

      const tuition = SCHOOL_TUITION[type] || 60000;
      set({
        eduDeepCurrentSchool: type,
        eduDeepYearsCompleted: 0,
        eduDeepYearsRemaining: SCHOOL_DURATIONS[type],
        eduDeepTuitionMethod: 'loan',
        eduDeepStudentLoanBalance: state.eduDeepStudentLoanBalance + tuition,
        eduDeepGrades: clamp(state.eduDeepGrades - rand(5, 15), 40, 100),
      });
      return { ok: true, outcome: `Accepted to ${type} school! ${SCHOOL_DURATIONS[type]} years to go. Loan: $${tuition.toLocaleString()}.`, title: 'Grad School Accepted', emoji: '📜' };
    },

    eduApplyCommunityCollege: () => {
      const state = get();
      if (state.eduDeepCurrentSchool) return { ok: false, reason: 'Already enrolled in school.' };

      const hasDiploma = state.eduDeepDegreeHighest === 'high_school' || state.eduDeepHasGed;
      if (!hasDiploma && state.eduDeepDegreeHighest === 'none' && !state.eduDeepDroppedOut) {
        return { ok: false, reason: 'Requires high school diploma or GED.' };
      }
      if (state.eduDeepDroppedOut && !state.eduDeepHasGed && state.eduDeepDegreeHighest === 'none') {
        return { ok: false, reason: 'Need a GED first after dropping out.' };
      }

      set({
        eduDeepCurrentSchool: 'community_college',
        eduDeepYearsCompleted: 0,
        eduDeepYearsRemaining: SCHOOL_DURATIONS.community_college,
        eduDeepTuitionMethod: 'free',
        eduDeepGrades: clamp(state.eduDeepGrades, 50, 100),
      });
      return { ok: true, outcome: 'Enrolled in community college! Free tuition. 2 years to go.', title: 'Community College', emoji: '📖' };
    },

    eduRushGreekOrg: () => {
      const state = get();
      if (state.eduDeepCurrentSchool !== 'university') return { ok: false, reason: 'Must be enrolled in university.' };
      if (state.eduDeepFratSorority) return { ok: false, reason: 'Already in a Greek organization.' };

      const gender = state.gender || 'male';
      const pool = gender === 'female' ? SORORITIES : FRATERNITIES;

      const considerChance = 0.3 + (state.eduDeepSmarts / 300) + (state.eduDeepPopularity / 200) + ((state.stats?.looks || 50) / 300);
      if (!chance(clamp(considerChance, 0.2, 0.8))) {
        set({ eduDeepPopularity: clamp(state.eduDeepPopularity - rand(5, 15)) });
        return { ok: true, outcome: 'They told you to go away. Ouch.', title: 'Rush Rejected', emoji: '😢' };
      }

      const trivia = pick(GREEK_TRIVIA);
      const passed = chance(0.5);

      if (passed) {
        const org = pick(pool);
        set({ eduDeepFratSorority: org, eduDeepPopularity: clamp(state.eduDeepPopularity + rand(5, 15)) });
        return { ok: true, outcome: `You answered the trivia correctly and were accepted into ${org}!`, title: 'Greek Life', emoji: '🏛️' };
      }

      set({ eduDeepPopularity: clamp(state.eduDeepPopularity - rand(3, 8)) });
      return { ok: true, outcome: `Trivia question: "${trivia.q}" — you got it wrong. Rejected.`, title: 'Rush Failed', emoji: '❌' };
    },

    eduGetGed: () => {
      const state = get();
      if (state.eduDeepDegreeHighest !== 'none') return { ok: false, reason: 'You already have a diploma.' };
      if (!state.eduDeepDroppedOut && !state.eduDeepExpelled) return { ok: false, reason: 'GED is only for dropouts or expelled students.' };
      if (state.eduDeepHasGed) return { ok: false, reason: 'You already have a GED.' };

      const cost = 1000 + rand(0, 500);
      if ((state.money || 0) < cost) return { ok: false, reason: `Cannot afford GED test ($${cost}).` };

      const passChance = 0.4 + (state.eduDeepSmarts / 200);
      const passed = chance(clamp(passChance, 0.2, 0.9));

      if (!passed) {
        set({ money: Math.round((state.money || 0) - cost) });
        return { ok: true, outcome: 'You failed the GED test. You can try again later.', title: 'GED Failed', emoji: '❌' };
      }

      set({
        eduDeepHasGed: true,
        eduDeepDegreeHighest: 'ged',
        money: Math.round((state.money || 0) - cost),
      });
      return { ok: true, outcome: `You passed the GED! Cost: $${cost}. You now have high school equivalency.`, title: 'GED Earned', emoji: '🎓' };
    },

    eduJoinClub: (clubName) => {
      const state = get();
      if (!state.eduDeepCurrentSchool) return { ok: false, reason: 'Not enrolled in school.' };

      const club = CLUBS.find((c) => c.id === clubName);
      if (!club) return { ok: false, reason: 'Unknown club.' };
      if (state.eduDeepClubs.includes(clubName)) return { ok: false, reason: 'Already in this club.' };

      if (club.isSport && state.eduDeepAthleticism < club.minAthleticism) {
        return { ok: false, reason: `Need at least ${club.minAthleticism} athleticism for ${club.label}.` };
      }
      if (state.eduDeepGrades < 40) return { ok: false, reason: 'Grades too low to join a club.' };

      if (club.isSport && !chance(0.7)) {
        return { ok: true, outcome: `You tried out for ${club.label} but didn't make the team.`, title: 'Tryout Failed', emoji: '😤' };
      }

      set({
        eduDeepClubs: [...state.eduDeepClubs, clubName],
        eduDeepPopularity: clamp(state.eduDeepPopularity + rand(2, 6)),
      });
      return { ok: true, outcome: `You joined ${club.label}! (+${club.hoursPerWeek} hrs/week)`, title: 'Joined Club', emoji: '🏅' };
    },

    eduJoinClique: (cliqueName) => {
      const state = get();
      if (!state.eduDeepCurrentSchool) return { ok: false, reason: 'Not enrolled in school.' };
      if (!['elementary', 'middle', 'high'].includes(state.eduDeepCurrentSchool) && state.eduDeepCurrentSchool !== 'university') {
        return { ok: false, reason: 'Cliques are only available in K-12 and university.' };
      }

      const clique = CLIQUES.find((c) => c.id === cliqueName);
      if (!clique) return { ok: false, reason: 'Unknown clique.' };
      if (state.eduDeepClique === cliqueName) return { ok: false, reason: 'Already in this clique.' };

      if (state.eduDeepPopularity < clique.minPopularity) return { ok: false, reason: 'Not popular enough.' };
      if ((state.stats?.looks || 50) < clique.minLooks) return { ok: false, reason: 'Doesn\'t meet appearance requirements.' };
      if (state.eduDeepSmarts < clique.minSmarts) return { ok: false, reason: 'Not smart enough for this group.' };
      if (clique.requiresSportsClub && !state.eduDeepClubs.some((c) => CLUBS.find((cl) => cl.id === c && cl.isSport))) {
        return { ok: false, reason: 'Must be on a sports team.' };
      }

      if (cliqueName === 'popular' && !chance(0.6)) {
        set({ eduDeepPopularity: clamp(state.eduDeepPopularity - rand(5, 12)) });
        return { ok: true, outcome: 'The popular kids rejected you. Your popularity dropped.', title: 'Clique Rejected', emoji: '😢' };
      }

      set({
        eduDeepClique: cliqueName,
        eduDeepPopularity: clamp(state.eduDeepPopularity + rand(3, 8)),
      });
      return { ok: true, outcome: `You joined the ${clique.label}.`, title: 'Joined Clique', emoji: '👥' };
    },

    eduReturnToSchool: (level) => {
      const state = get();
      if (state.eduDeepCurrentSchool) return { ok: false, reason: 'Already enrolled in school.' };

      if (level === 'community_college') return get().eduApplyCommunityCollege();
      if (level === 'university') return { ok: false, reason: 'Use eduApplyUniversity(major) to apply.' };
      if (GRAD_SCHOOL_MAJOR_KEY[level]) return { ok: false, reason: 'Use eduApplyGraduateSchool(type) to apply.' };

      return { ok: false, reason: 'Invalid school level for re-enrollment.' };
    },

    eduAnnualTick: () => {
      const state = get();
      if (!state.eduDeepCurrentSchool) return;

      let grades = state.eduDeepGrades;
      let smarts = state.eduDeepSmarts;
      let popularity = state.eduDeepPopularity;
      let athleticism = state.eduDeepAthleticism;
      let yearsRemaining = state.eduDeepYearsRemaining;
      let yearsCompleted = state.eduDeepYearsCompleted;
      let clubs = [...state.eduDeepClubs];
      let currentSchool = state.eduDeepCurrentSchool;
      let degreeHighest = state.eduDeepDegreeHighest;
      let expelled = state.eduDeepExpelled;
      let clique = state.eduDeepClique;
      let loanBalance = state.eduDeepStudentLoanBalance;

      // 1. Grades fluctuate
      grades = clamp(grades + rand(-5, 5));

      // 2. Smarts growth while in school
      smarts = clamp(smarts + rand(1, 3));

      // 3. Sports club athleticism boost
      const inSport = clubs.some((c) => CLUBS.find((cl) => cl.id === c && cl.isSport));
      if (inSport) {
        athleticism = clamp(athleticism + rand(2, 5));
      }

      // 4. Club performance check: low grades -> kicked
      if (grades < 35 && clubs.length > 0) {
        const kicked = pick(clubs);
        clubs = clubs.filter((c) => c !== kicked);
      }

      // 5. Random events
      if (chance(0.08)) {
        // Troublemaker event -> possible expulsion
        if (chance(0.15)) {
          expelled = true;
          currentSchool = null;
          yearsRemaining = 0;
          yearsCompleted = 0;
          clubs = [];
          clique = null;
          set({
            eduDeepCurrentSchool: null,
            eduDeepYearsRemaining: 0,
            eduDeepYearsCompleted: 0,
            eduDeepExpelled: true,
            eduDeepClubs: [],
            eduDeepClique: null,
            eduDeepGrades: grades,
            eduDeepSmarts: smarts,
            eduDeepPopularity: clamp(popularity - rand(10, 20)),
            eduDeepAthleticism: athleticism,
          });
          return;
        }
        // Minor trouble: grades/popularity hit
        grades = clamp(grades - rand(3, 8));
        popularity = clamp(popularity + rand(-5, 5));
      }

      // 6. Popularity shifts from clique
      if (clique === 'popular') popularity = clamp(popularity + rand(1, 4));
      if (clique === 'loners') popularity = clamp(popularity - rand(0, 2));

      // 7. Decrement years remaining
      yearsRemaining = Math.max(0, yearsRemaining - 1);
      yearsCompleted += 1;

      // 8. Graduation check
      if (yearsRemaining === 0) {
        const degree = DEGREE_MAP[state.eduDeepCurrentSchool];
        if (degree) {
          degreeHighest = degree;
        }

        set({
          eduDeepCurrentSchool: null,
          eduDeepYearsRemaining: 0,
          eduDeepYearsCompleted: 0,
          eduDeepGrades: grades,
          eduDeepSmarts: clamp(smarts + rand(2, 5)),
          eduDeepPopularity: popularity,
          eduDeepAthleticism: athleticism,
          eduDeepDegreeHighest: degreeHighest,
          eduDeepClubs: [],
          eduDeepClique: null,
          eduDeepExpelled: expelled,
        });
        return;
      }

      // 9. Loan interest (invisible to player per spec, but balance persists)
      // 10. Frat/sorority membership persists (no change needed)

      set({
        eduDeepGrades: grades,
        eduDeepSmarts: smarts,
        eduDeepPopularity: popularity,
        eduDeepAthleticism: athleticism,
        eduDeepYearsRemaining: yearsRemaining,
        eduDeepYearsCompleted: yearsCompleted,
        eduDeepClubs: clubs,
        eduDeepClique: clique,
        eduDeepExpelled: expelled,
        eduDeepStudentLoanBalance: loanBalance,
      });
    },
  };
}
