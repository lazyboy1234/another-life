/**
 * @file career.js — Career + Education system for Another Life
 * @description Full career simulation: jobs across 10 categories, education pipeline,
 * promotions, performance reviews, side hustles, freelancing, and retirement.
 * Exports a zustand slice factory (createCareerSlice) plus static data tables.
 *
 * Usage: merge into the root store via `...createCareerSlice(set, get)`
 *
 * ─── State Keys ──────────────────────────────────────────────────────────────
 * @property {object|null} currentJob - Current job object {id, title, category, baseSalary, ...} or null
 * @property {number} jobPerformance - 0-100, affects raises/promotions/firing
 * @property {number} jobYearsInRole - Years at current position
 * @property {number} jobYearsInCompany - Total years at current company
 * @property {number} jobHoursPerWeek - 38-70, adjustable
 * @property {number} supervisorRelationship - 0-100
 * @property {boolean} isRetired - Whether character has retired
 * @property {number} pension - Yearly pension after retirement
 * @property {object|null} partTimeJob - {id, title, hourlyWage, hoursPerWeek} or null
 * @property {object|null} sideHustle - {type, followers, monthlyIncome} or null
 * @property {string|null} educationLevel - Current highest education level achieved
 * @property {string|null} enrolledSchool - Currently enrolled school level or null
 * @property {number} schoolYearsRemaining - Years left in current enrollment
 * @property {number} fame - 0-100
 * @property {object|null} mentor - {name, quality, yearsActive} or null
 * @property {string[]} completedEducation - Array of completed education level ids
 * @property {object|null} freelanceGig - {skill, reputation, monthlyIncome} or null
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function applyForJob(jobId) → {ok, outcome, title, emoji}
 * @function workHard() → {ok, outcome, title, emoji}
 * @function slackOff() → {ok, outcome, title, emoji}
 * @function askForRaise() → {ok, outcome, title, emoji}
 * @function askForPromotion() → {ok, outcome, title, emoji}
 * @function quitJob() → {ok, outcome, title, emoji}
 * @function retireFromJob() → {ok, outcome, title, emoji}
 * @function goToSchool(level) → {ok, outcome, title, emoji}
 * @function graduate() → {ok, outcome, title, emoji}
 * @function startSideHustle(type) → {ok, outcome, title, emoji}
 * @function tryFreelance(skill) → {ok, outcome, title, emoji}
 * @function careerAnnualTick() → void (called by ageUp)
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

export const EDUCATION_LEVELS = [
  { id: 'high_school', label: 'High School', emoji: '🎓', duration: 0, cost: 0, minAge: 18, minSmarts: 0 },
  { id: 'community_college', label: 'Community College', emoji: '📖', duration: 2, cost: 12000, minAge: 18, minSmarts: 20 },
  { id: 'bachelors_arts', label: 'Bachelor of Arts', emoji: '🏛️', duration: 4, cost: 80000, minAge: 18, minSmarts: 35 },
  { id: 'bachelors_science', label: 'Bachelor of Science', emoji: '🔬', duration: 4, cost: 90000, minAge: 18, minSmarts: 40 },
  { id: 'masters', label: "Master's Degree", emoji: '📜', duration: 2, cost: 60000, minAge: 22, minSmarts: 55 },
  { id: 'phd', label: 'PhD', emoji: '🎓', duration: 4, cost: 40000, minAge: 24, minSmarts: 70 },
  { id: 'med_school', label: 'Medical School', emoji: '⚕️', duration: 4, cost: 200000, minAge: 22, minSmarts: 75 },
  { id: 'law_school', label: 'Law School', emoji: '⚖️', duration: 3, cost: 150000, minAge: 22, minSmarts: 65 },
  { id: 'military_academy', label: 'Military Academy', emoji: '🎖️', duration: 4, cost: 0, minAge: 18, minSmarts: 40 },
];

export const PROMOTION_FORMULAS = {
  baseChance: 0.15,
  performanceWeight: 0.4,
  supervisorWeight: 0.25,
  yearsWeight: 0.2,
  smartsWeight: 0.15,
  calculate(performance, supervisorRel, yearsInRole, smarts, yearsToPromote) {
    const perfFactor = (performance / 100) * this.performanceWeight;
    const supFactor = (supervisorRel / 100) * this.supervisorWeight;
    const yearsFactor = Math.min(yearsInRole / yearsToPromote, 1.0) * this.yearsWeight;
    const smartsFactor = (smarts / 100) * this.smartsWeight;
    return this.baseChance + perfFactor + supFactor + yearsFactor + smartsFactor;
  },
  fireChance(performance, supervisorRel) {
    if (performance > 40 && supervisorRel > 30) return 0;
    const base = 0.05;
    const perfPenalty = Math.max(0, (40 - performance) / 100) * 0.3;
    const supPenalty = Math.max(0, (30 - supervisorRel) / 100) * 0.2;
    return base + perfPenalty + supPenalty;
  },
  raiseChance(performance, supervisorRel, yearsInRole) {
    const base = 0.2;
    const perfBonus = (performance / 100) * 0.3;
    const supBonus = (supervisorRel / 100) * 0.2;
    const yearsBonus = Math.min(yearsInRole * 0.05, 0.15);
    return base + perfBonus + supBonus + yearsBonus;
  },
};

export const JOBS = [
  // ─── Blue-Collar ─────────────────────────────────────────────────────────
  { id: 'janitor', title: 'Janitor', category: 'blue_collar', minEducation: null, minAge: 16, baseSalary: 22000, smartsRequired: 0, looksRequired: 0, promotionPath: ['maintenance_supervisor'], yearsToPromote: 4 },
  { id: 'maintenance_supervisor', title: 'Maintenance Supervisor', category: 'blue_collar', minEducation: null, minAge: 20, baseSalary: 38000, smartsRequired: 15, looksRequired: 0, promotionPath: ['facilities_manager'], yearsToPromote: 5 },
  { id: 'facilities_manager', title: 'Facilities Manager', category: 'blue_collar', minEducation: 'high_school', minAge: 25, baseSalary: 55000, smartsRequired: 30, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },
  { id: 'fast_food_worker', title: 'Fast Food Worker', category: 'blue_collar', minEducation: null, minAge: 16, baseSalary: 20000, smartsRequired: 0, looksRequired: 0, promotionPath: ['shift_manager'], yearsToPromote: 2 },
  { id: 'shift_manager', title: 'Shift Manager', category: 'blue_collar', minEducation: null, minAge: 18, baseSalary: 32000, smartsRequired: 15, looksRequired: 0, promotionPath: ['restaurant_manager'], yearsToPromote: 3 },
  { id: 'restaurant_manager', title: 'Restaurant Manager', category: 'blue_collar', minEducation: 'high_school', minAge: 22, baseSalary: 48000, smartsRequired: 30, looksRequired: 0, promotionPath: ['district_manager'], yearsToPromote: 5 },
  { id: 'district_manager', title: 'District Manager', category: 'blue_collar', minEducation: 'high_school', minAge: 28, baseSalary: 72000, smartsRequired: 40, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },
  { id: 'construction_worker', title: 'Construction Worker', category: 'blue_collar', minEducation: null, minAge: 18, baseSalary: 35000, smartsRequired: 10, looksRequired: 0, promotionPath: ['foreman'], yearsToPromote: 4 },
  { id: 'foreman', title: 'Foreman', category: 'blue_collar', minEducation: 'high_school', minAge: 24, baseSalary: 55000, smartsRequired: 25, looksRequired: 0, promotionPath: ['construction_superintendent'], yearsToPromote: 5 },
  { id: 'construction_superintendent', title: 'Construction Superintendent', category: 'blue_collar', minEducation: 'high_school', minAge: 30, baseSalary: 82000, smartsRequired: 35, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },
  { id: 'mechanic', title: 'Mechanic', category: 'blue_collar', minEducation: null, minAge: 18, baseSalary: 38000, smartsRequired: 20, looksRequired: 0, promotionPath: ['shop_owner'], yearsToPromote: 6 },
  { id: 'shop_owner', title: 'Auto Shop Owner', category: 'blue_collar', minEducation: 'high_school', minAge: 28, baseSalary: 75000, smartsRequired: 35, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'plumber', title: 'Plumber', category: 'blue_collar', minEducation: null, minAge: 18, baseSalary: 45000, smartsRequired: 20, looksRequired: 0, promotionPath: ['master_plumber'], yearsToPromote: 5 },
  { id: 'master_plumber', title: 'Master Plumber', category: 'blue_collar', minEducation: 'high_school', minAge: 26, baseSalary: 72000, smartsRequired: 30, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },
  { id: 'electrician', title: 'Electrician', category: 'blue_collar', minEducation: null, minAge: 18, baseSalary: 48000, smartsRequired: 25, looksRequired: 0, promotionPath: ['master_electrician'], yearsToPromote: 5 },
  { id: 'master_electrician', title: 'Master Electrician', category: 'blue_collar', minEducation: 'high_school', minAge: 26, baseSalary: 78000, smartsRequired: 35, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },
  { id: 'truck_driver', title: 'Truck Driver', category: 'blue_collar', minEducation: null, minAge: 21, baseSalary: 42000, smartsRequired: 10, looksRequired: 0, promotionPath: ['fleet_dispatcher'], yearsToPromote: 5 },
  { id: 'fleet_dispatcher', title: 'Fleet Dispatcher', category: 'blue_collar', minEducation: 'high_school', minAge: 26, baseSalary: 55000, smartsRequired: 30, looksRequired: 0, promotionPath: [], yearsToPromote: 5 },

  // ─── White-Collar ────────────────────────────────────────────────────────
  { id: 'office_clerk', title: 'Office Clerk', category: 'white_collar', minEducation: 'high_school', minAge: 18, baseSalary: 28000, smartsRequired: 20, looksRequired: 0, promotionPath: ['admin_assistant'], yearsToPromote: 2 },
  { id: 'admin_assistant', title: 'Administrative Assistant', category: 'white_collar', minEducation: 'high_school', minAge: 20, baseSalary: 35000, smartsRequired: 25, looksRequired: 0, promotionPath: ['office_manager'], yearsToPromote: 3 },
  { id: 'office_manager', title: 'Office Manager', category: 'white_collar', minEducation: 'community_college', minAge: 24, baseSalary: 52000, smartsRequired: 35, looksRequired: 0, promotionPath: ['operations_director'], yearsToPromote: 4 },
  { id: 'operations_director', title: 'Operations Director', category: 'white_collar', minEducation: 'bachelors_arts', minAge: 30, baseSalary: 95000, smartsRequired: 50, looksRequired: 0, promotionPath: ['vp_operations'], yearsToPromote: 5 },
  { id: 'vp_operations', title: 'VP of Operations', category: 'white_collar', minEducation: 'masters', minAge: 35, baseSalary: 160000, smartsRequired: 60, looksRequired: 0, promotionPath: ['coo'], yearsToPromote: 6 },
  { id: 'coo', title: 'Chief Operating Officer', category: 'white_collar', minEducation: 'masters', minAge: 40, baseSalary: 280000, smartsRequired: 70, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'accountant', title: 'Accountant', category: 'white_collar', minEducation: 'bachelors_science', minAge: 22, baseSalary: 55000, smartsRequired: 45, looksRequired: 0, promotionPath: ['senior_accountant'], yearsToPromote: 3 },
  { id: 'senior_accountant', title: 'Senior Accountant', category: 'white_collar', minEducation: 'bachelors_science', minAge: 26, baseSalary: 75000, smartsRequired: 55, looksRequired: 0, promotionPath: ['cfo'], yearsToPromote: 5 },
  { id: 'cfo', title: 'Chief Financial Officer', category: 'white_collar', minEducation: 'masters', minAge: 35, baseSalary: 250000, smartsRequired: 70, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'hr_coordinator', title: 'HR Coordinator', category: 'white_collar', minEducation: 'bachelors_arts', minAge: 22, baseSalary: 42000, smartsRequired: 30, looksRequired: 15, promotionPath: ['hr_manager'], yearsToPromote: 3 },
  { id: 'hr_manager', title: 'HR Manager', category: 'white_collar', minEducation: 'bachelors_arts', minAge: 28, baseSalary: 72000, smartsRequired: 45, looksRequired: 15, promotionPath: ['hr_director'], yearsToPromote: 4 },
  { id: 'hr_director', title: 'HR Director', category: 'white_collar', minEducation: 'masters', minAge: 34, baseSalary: 120000, smartsRequired: 55, looksRequired: 15, promotionPath: [], yearsToPromote: 6 },

  // ─── Medical ──────────────────────────────────────────────────────────────
  { id: 'nurse', title: 'Nurse', category: 'medical', minEducation: 'bachelors_science', minAge: 22, baseSalary: 62000, smartsRequired: 45, looksRequired: 0, promotionPath: ['charge_nurse'], yearsToPromote: 3 },
  { id: 'charge_nurse', title: 'Charge Nurse', category: 'medical', minEducation: 'bachelors_science', minAge: 26, baseSalary: 78000, smartsRequired: 50, looksRequired: 0, promotionPath: ['nurse_practitioner'], yearsToPromote: 4 },
  { id: 'nurse_practitioner', title: 'Nurse Practitioner', category: 'medical', minEducation: 'masters', minAge: 28, baseSalary: 110000, smartsRequired: 60, looksRequired: 0, promotionPath: [], yearsToPromote: 5 },
  { id: 'medical_resident', title: 'Medical Resident', category: 'medical', minEducation: 'med_school', minAge: 26, baseSalary: 58000, smartsRequired: 70, looksRequired: 0, promotionPath: ['attending_physician'], yearsToPromote: 3 },
  { id: 'attending_physician', title: 'Attending Physician', category: 'medical', minEducation: 'med_school', minAge: 30, baseSalary: 220000, smartsRequired: 75, looksRequired: 0, promotionPath: ['chief_of_medicine'], yearsToPromote: 6 },
  { id: 'chief_of_medicine', title: 'Chief of Medicine', category: 'medical', minEducation: 'med_school', minAge: 40, baseSalary: 380000, smartsRequired: 80, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'surgeon', title: 'Surgeon', category: 'medical', minEducation: 'med_school', minAge: 30, baseSalary: 320000, smartsRequired: 80, looksRequired: 0, promotionPath: ['chief_surgeon'], yearsToPromote: 7 },
  { id: 'chief_surgeon', title: 'Chief Surgeon', category: 'medical', minEducation: 'med_school', minAge: 40, baseSalary: 500000, smartsRequired: 85, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'dentist', title: 'Dentist', category: 'medical', minEducation: 'med_school', minAge: 26, baseSalary: 160000, smartsRequired: 65, looksRequired: 0, promotionPath: ['dental_practice_owner'], yearsToPromote: 5 },
  { id: 'dental_practice_owner', title: 'Dental Practice Owner', category: 'medical', minEducation: 'med_school', minAge: 32, baseSalary: 280000, smartsRequired: 65, looksRequired: 0, promotionPath: [], yearsToPromote: 7 },
  { id: 'pharmacist', title: 'Pharmacist', category: 'medical', minEducation: 'masters', minAge: 24, baseSalary: 125000, smartsRequired: 60, looksRequired: 0, promotionPath: ['pharmacy_director'], yearsToPromote: 5 },
  { id: 'pharmacy_director', title: 'Pharmacy Director', category: 'medical', minEducation: 'masters', minAge: 32, baseSalary: 175000, smartsRequired: 65, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },

  // ─── Legal ───────────────────────────────────────────────────────────────
  { id: 'paralegal', title: 'Paralegal', category: 'legal', minEducation: 'bachelors_arts', minAge: 22, baseSalary: 48000, smartsRequired: 40, looksRequired: 0, promotionPath: ['senior_paralegal'], yearsToPromote: 3 },
  { id: 'senior_paralegal', title: 'Senior Paralegal', category: 'legal', minEducation: 'bachelors_arts', minAge: 26, baseSalary: 62000, smartsRequired: 45, looksRequired: 0, promotionPath: [], yearsToPromote: 4 },
  { id: 'associate_attorney', title: 'Associate Attorney', category: 'legal', minEducation: 'law_school', minAge: 25, baseSalary: 95000, smartsRequired: 60, looksRequired: 0, promotionPath: ['senior_attorney'], yearsToPromote: 4 },
  { id: 'senior_attorney', title: 'Senior Attorney', category: 'legal', minEducation: 'law_school', minAge: 30, baseSalary: 155000, smartsRequired: 65, looksRequired: 0, promotionPath: ['partner'], yearsToPromote: 5 },
  { id: 'partner', title: 'Law Partner', category: 'legal', minEducation: 'law_school', minAge: 36, baseSalary: 320000, smartsRequired: 70, looksRequired: 0, promotionPath: ['managing_partner'], yearsToPromote: 7 },
  { id: 'managing_partner', title: 'Managing Partner', category: 'legal', minEducation: 'law_school', minAge: 42, baseSalary: 550000, smartsRequired: 75, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'public_defender', title: 'Public Defender', category: 'legal', minEducation: 'law_school', minAge: 25, baseSalary: 60000, smartsRequired: 55, looksRequired: 0, promotionPath: ['district_attorney'], yearsToPromote: 5 },
  { id: 'district_attorney', title: 'District Attorney', category: 'legal', minEducation: 'law_school', minAge: 32, baseSalary: 130000, smartsRequired: 65, looksRequired: 0, promotionPath: ['judge'], yearsToPromote: 6 },
  { id: 'judge', title: 'Judge', category: 'legal', minEducation: 'law_school', minAge: 40, baseSalary: 200000, smartsRequired: 70, looksRequired: 0, promotionPath: [], yearsToPromote: 10 },

  // ─── Tech ─────────────────────────────────────────────────────────────────
  { id: 'it_support', title: 'IT Support', category: 'tech', minEducation: 'high_school', minAge: 18, baseSalary: 38000, smartsRequired: 30, looksRequired: 0, promotionPath: ['systems_admin'], yearsToPromote: 3 },
  { id: 'systems_admin', title: 'Systems Administrator', category: 'tech', minEducation: 'community_college', minAge: 22, baseSalary: 62000, smartsRequired: 45, looksRequired: 0, promotionPath: ['devops_engineer'], yearsToPromote: 3 },
  { id: 'devops_engineer', title: 'DevOps Engineer', category: 'tech', minEducation: 'bachelors_science', minAge: 24, baseSalary: 110000, smartsRequired: 55, looksRequired: 0, promotionPath: ['staff_engineer'], yearsToPromote: 4 },
  { id: 'junior_developer', title: 'Junior Developer', category: 'tech', minEducation: 'bachelors_science', minAge: 22, baseSalary: 65000, smartsRequired: 45, looksRequired: 0, promotionPath: ['senior_developer'], yearsToPromote: 3 },
  { id: 'senior_developer', title: 'Senior Developer', category: 'tech', minEducation: 'bachelors_science', minAge: 26, baseSalary: 120000, smartsRequired: 55, looksRequired: 0, promotionPath: ['staff_engineer'], yearsToPromote: 4 },
  { id: 'staff_engineer', title: 'Staff Engineer', category: 'tech', minEducation: 'bachelors_science', minAge: 30, baseSalary: 180000, smartsRequired: 65, looksRequired: 0, promotionPath: ['vp_engineering'], yearsToPromote: 5 },
  { id: 'vp_engineering', title: 'VP of Engineering', category: 'tech', minEducation: 'masters', minAge: 35, baseSalary: 280000, smartsRequired: 70, looksRequired: 0, promotionPath: ['cto'], yearsToPromote: 5 },
  { id: 'cto', title: 'Chief Technology Officer', category: 'tech', minEducation: 'masters', minAge: 38, baseSalary: 400000, smartsRequired: 75, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'data_analyst', title: 'Data Analyst', category: 'tech', minEducation: 'bachelors_science', minAge: 22, baseSalary: 60000, smartsRequired: 45, looksRequired: 0, promotionPath: ['data_scientist'], yearsToPromote: 3 },
  { id: 'data_scientist', title: 'Data Scientist', category: 'tech', minEducation: 'masters', minAge: 26, baseSalary: 130000, smartsRequired: 65, looksRequired: 0, promotionPath: ['ml_director'], yearsToPromote: 4 },
  { id: 'ml_director', title: 'ML Director', category: 'tech', minEducation: 'phd', minAge: 32, baseSalary: 250000, smartsRequired: 75, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },

  // ─── Military ────────────────────────────────────────────────────────────
  { id: 'private', title: 'Private', category: 'military', minEducation: 'high_school', minAge: 18, baseSalary: 28000, smartsRequired: 15, looksRequired: 0, promotionPath: ['corporal'], yearsToPromote: 2 },
  { id: 'corporal', title: 'Corporal', category: 'military', minEducation: 'high_school', minAge: 20, baseSalary: 34000, smartsRequired: 20, looksRequired: 0, promotionPath: ['sergeant'], yearsToPromote: 2 },
  { id: 'sergeant', title: 'Sergeant', category: 'military', minEducation: 'high_school', minAge: 22, baseSalary: 42000, smartsRequired: 30, looksRequired: 0, promotionPath: ['lieutenant'], yearsToPromote: 3 },
  { id: 'lieutenant', title: 'Lieutenant', category: 'military', minEducation: 'military_academy', minAge: 22, baseSalary: 55000, smartsRequired: 40, looksRequired: 0, promotionPath: ['captain'], yearsToPromote: 3 },
  { id: 'captain', title: 'Captain', category: 'military', minEducation: 'military_academy', minAge: 26, baseSalary: 72000, smartsRequired: 50, looksRequired: 0, promotionPath: ['major'], yearsToPromote: 4 },
  { id: 'major', title: 'Major', category: 'military', minEducation: 'military_academy', minAge: 30, baseSalary: 88000, smartsRequired: 55, looksRequired: 0, promotionPath: ['colonel'], yearsToPromote: 4 },
  { id: 'colonel', title: 'Colonel', category: 'military', minEducation: 'military_academy', minAge: 36, baseSalary: 115000, smartsRequired: 60, looksRequired: 0, promotionPath: ['general'], yearsToPromote: 5 },
  { id: 'general', title: 'General', category: 'military', minEducation: 'military_academy', minAge: 42, baseSalary: 190000, smartsRequired: 70, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },

  // ─── Arts ─────────────────────────────────────────────────────────────────
  { id: 'barista_artist', title: 'Barista (Aspiring Artist)', category: 'arts', minEducation: null, minAge: 18, baseSalary: 22000, smartsRequired: 10, looksRequired: 0, promotionPath: ['freelance_artist'], yearsToPromote: 3 },
  { id: 'freelance_artist', title: 'Freelance Artist', category: 'arts', minEducation: null, minAge: 20, baseSalary: 35000, smartsRequired: 25, looksRequired: 0, promotionPath: ['gallery_artist'], yearsToPromote: 4 },
  { id: 'gallery_artist', title: 'Gallery Artist', category: 'arts', minEducation: 'bachelors_arts', minAge: 25, baseSalary: 65000, smartsRequired: 40, looksRequired: 0, promotionPath: ['famous_artist'], yearsToPromote: 6 },
  { id: 'famous_artist', title: 'Famous Artist', category: 'arts', minEducation: 'bachelors_arts', minAge: 30, baseSalary: 200000, smartsRequired: 50, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'session_musician', title: 'Session Musician', category: 'arts', minEducation: null, minAge: 18, baseSalary: 30000, smartsRequired: 20, looksRequired: 0, promotionPath: ['touring_musician'], yearsToPromote: 3 },
  { id: 'touring_musician', title: 'Touring Musician', category: 'arts', minEducation: null, minAge: 22, baseSalary: 55000, smartsRequired: 30, looksRequired: 20, promotionPath: ['recording_artist'], yearsToPromote: 4 },
  { id: 'recording_artist', title: 'Recording Artist', category: 'arts', minEducation: null, minAge: 20, baseSalary: 120000, smartsRequired: 35, looksRequired: 40, promotionPath: ['music_superstar'], yearsToPromote: 5 },
  { id: 'music_superstar', title: 'Music Superstar', category: 'arts', minEducation: null, minAge: 22, baseSalary: 2000000, smartsRequired: 40, looksRequired: 60, promotionPath: [], yearsToPromote: 10 },
  { id: 'background_actor', title: 'Background Actor', category: 'arts', minEducation: null, minAge: 18, baseSalary: 25000, smartsRequired: 10, looksRequired: 30, promotionPath: ['tv_actor'], yearsToPromote: 4 },
  { id: 'tv_actor', title: 'TV Actor', category: 'arts', minEducation: null, minAge: 20, baseSalary: 85000, smartsRequired: 25, looksRequired: 50, promotionPath: ['movie_star'], yearsToPromote: 5 },
  { id: 'movie_star', title: 'Movie Star', category: 'arts', minEducation: null, minAge: 24, baseSalary: 500000, smartsRequired: 35, looksRequired: 65, promotionPath: ['a_list_celebrity'], yearsToPromote: 6 },
  { id: 'a_list_celebrity', title: 'A-List Celebrity', category: 'arts', minEducation: null, minAge: 28, baseSalary: 5000000, smartsRequired: 40, looksRequired: 70, promotionPath: [], yearsToPromote: 10 },

  // ─── Sports ──────────────────────────────────────────────────────────────
  { id: 'minor_league', title: 'Minor League Athlete', category: 'sports', minEducation: null, minAge: 18, baseSalary: 35000, smartsRequired: 10, looksRequired: 30, promotionPath: ['pro_athlete'], yearsToPromote: 3 },
  { id: 'pro_athlete', title: 'Professional Athlete', category: 'sports', minEducation: null, minAge: 20, baseSalary: 500000, smartsRequired: 15, looksRequired: 40, promotionPath: ['all_star_athlete'], yearsToPromote: 4 },
  { id: 'all_star_athlete', title: 'All-Star Athlete', category: 'sports', minEducation: null, minAge: 22, baseSalary: 3000000, smartsRequired: 20, looksRequired: 50, promotionPath: ['hall_of_fame'], yearsToPromote: 5 },
  { id: 'hall_of_fame', title: 'Hall of Fame Legend', category: 'sports', minEducation: null, minAge: 28, baseSalary: 10000000, smartsRequired: 25, looksRequired: 50, promotionPath: [], yearsToPromote: 8 },
  { id: 'personal_trainer', title: 'Personal Trainer', category: 'sports', minEducation: 'high_school', minAge: 18, baseSalary: 35000, smartsRequired: 20, looksRequired: 40, promotionPath: ['gym_owner'], yearsToPromote: 4 },
  { id: 'gym_owner', title: 'Gym Owner', category: 'sports', minEducation: 'high_school', minAge: 25, baseSalary: 85000, smartsRequired: 35, looksRequired: 30, promotionPath: [], yearsToPromote: 6 },

  // ─── Criminal Front ──────────────────────────────────────────────────────
  { id: 'street_dealer', title: 'Street Dealer', category: 'criminal_front', minEducation: null, minAge: 16, baseSalary: 40000, smartsRequired: 10, looksRequired: 0, promotionPath: ['drug_lieutenant'], yearsToPromote: 2 },
  { id: 'drug_lieutenant', title: 'Drug Lieutenant', category: 'criminal_front', minEducation: null, minAge: 20, baseSalary: 120000, smartsRequired: 25, looksRequired: 0, promotionPath: ['cartel_boss'], yearsToPromote: 4 },
  { id: 'cartel_boss', title: 'Cartel Boss', category: 'criminal_front', minEducation: null, minAge: 28, baseSalary: 800000, smartsRequired: 40, looksRequired: 0, promotionPath: [], yearsToPromote: 6 },
  { id: 'pickpocket', title: 'Pickpocket', category: 'criminal_front', minEducation: null, minAge: 14, baseSalary: 18000, smartsRequired: 15, looksRequired: 0, promotionPath: ['burglar'], yearsToPromote: 2 },
  { id: 'burglar', title: 'Burglar', category: 'criminal_front', minEducation: null, minAge: 18, baseSalary: 55000, smartsRequired: 25, looksRequired: 0, promotionPath: ['heist_planner'], yearsToPromote: 3 },
  { id: 'heist_planner', title: 'Heist Planner', category: 'criminal_front', minEducation: null, minAge: 24, baseSalary: 250000, smartsRequired: 50, looksRequired: 0, promotionPath: ['crime_lord'], yearsToPromote: 5 },
  { id: 'crime_lord', title: 'Crime Lord', category: 'criminal_front', minEducation: null, minAge: 30, baseSalary: 1500000, smartsRequired: 60, looksRequired: 0, promotionPath: [], yearsToPromote: 8 },
  { id: 'con_artist', title: 'Con Artist', category: 'criminal_front', minEducation: null, minAge: 18, baseSalary: 70000, smartsRequired: 40, looksRequired: 40, promotionPath: ['master_grifter'], yearsToPromote: 4 },
  { id: 'master_grifter', title: 'Master Grifter', category: 'criminal_front', minEducation: null, minAge: 25, baseSalary: 300000, smartsRequired: 55, looksRequired: 50, promotionPath: [], yearsToPromote: 6 },

  // ─── Royalty ─────────────────────────────────────────────────────────────
  { id: 'royal_attendant', title: 'Royal Attendant', category: 'royalty', minEducation: 'bachelors_arts', minAge: 22, baseSalary: 45000, smartsRequired: 30, looksRequired: 40, promotionPath: ['royal_advisor'], yearsToPromote: 5 },
  { id: 'royal_advisor', title: 'Royal Advisor', category: 'royalty', minEducation: 'masters', minAge: 30, baseSalary: 120000, smartsRequired: 55, looksRequired: 30, promotionPath: ['duke_duchess'], yearsToPromote: 6 },
  { id: 'duke_duchess', title: 'Duke/Duchess', category: 'royalty', minEducation: 'masters', minAge: 35, baseSalary: 500000, smartsRequired: 50, looksRequired: 50, promotionPath: ['monarch'], yearsToPromote: 10 },
  { id: 'monarch', title: 'Monarch', category: 'royalty', minEducation: null, minAge: 40, baseSalary: 5000000, smartsRequired: 50, looksRequired: 40, promotionPath: [], yearsToPromote: 20 },

  // ─── Fame ────────────────────────────────────────────────────────────────
  { id: 'social_media_intern', title: 'Social Media Intern', category: 'fame', minEducation: null, minAge: 16, baseSalary: 18000, smartsRequired: 15, looksRequired: 30, promotionPath: ['influencer'], yearsToPromote: 2 },
  { id: 'influencer', title: 'Influencer', category: 'fame', minEducation: null, minAge: 18, baseSalary: 60000, smartsRequired: 20, looksRequired: 45, promotionPath: ['viral_star'], yearsToPromote: 3 },
  { id: 'viral_star', title: 'Viral Star', category: 'fame', minEducation: null, minAge: 18, baseSalary: 250000, smartsRequired: 25, looksRequired: 55, promotionPath: ['mega_influencer'], yearsToPromote: 3 },
  { id: 'mega_influencer', title: 'Mega Influencer', category: 'fame', minEducation: null, minAge: 20, baseSalary: 1500000, smartsRequired: 30, looksRequired: 60, promotionPath: [], yearsToPromote: 5 },
  { id: 'reality_tv_contestant', title: 'Reality TV Contestant', category: 'fame', minEducation: null, minAge: 18, baseSalary: 40000, smartsRequired: 10, looksRequired: 50, promotionPath: ['reality_tv_star'], yearsToPromote: 1 },
  { id: 'reality_tv_star', title: 'Reality TV Star', category: 'fame', minEducation: null, minAge: 20, baseSalary: 200000, smartsRequired: 15, looksRequired: 55, promotionPath: ['media_mogul'], yearsToPromote: 4 },
  { id: 'media_mogul', title: 'Media Mogul', category: 'fame', minEducation: null, minAge: 28, baseSalary: 3000000, smartsRequired: 45, looksRequired: 40, promotionPath: [], yearsToPromote: 8 },
];

const SIDE_HUSTLE_TYPES = [
  { type: 'youtube', label: 'YouTube Channel', startIncome: 0, growthRate: 0.3, maxIncome: 15000 },
  { type: 'etsy', label: 'Etsy Shop', startIncome: 200, growthRate: 0.2, maxIncome: 8000 },
  { type: 'dropshipping', label: 'Dropshipping Store', startIncome: 0, growthRate: 0.25, maxIncome: 12000 },
  { type: 'tutoring', label: 'Tutoring', startIncome: 500, growthRate: 0.1, maxIncome: 5000 },
  { type: 'onlyfans', label: 'OnlyFans', startIncome: 100, growthRate: 0.35, maxIncome: 25000 },
  { type: 'reselling', label: 'Reselling (Sneakers/Vintage)', startIncome: 300, growthRate: 0.15, maxIncome: 6000 },
  { type: 'crypto_trading', label: 'Crypto Day Trading', startIncome: 0, growthRate: 0.4, maxIncome: 20000 },
  { type: 'blogging', label: 'Blog / Newsletter', startIncome: 0, growthRate: 0.15, maxIncome: 8000 },
];

const FREELANCE_SKILLS = [
  { skill: 'writing', label: 'Freelance Writing', baseRate: 40, maxRate: 150, smartsMin: 35 },
  { skill: 'design', label: 'Graphic Design', baseRate: 50, maxRate: 175, smartsMin: 30 },
  { skill: 'programming', label: 'Freelance Programming', baseRate: 75, maxRate: 250, smartsMin: 50 },
  { skill: 'photography', label: 'Photography', baseRate: 45, maxRate: 200, smartsMin: 25 },
  { skill: 'video_editing', label: 'Video Editing', baseRate: 55, maxRate: 180, smartsMin: 30 },
  { skill: 'consulting', label: 'Business Consulting', baseRate: 100, maxRate: 400, smartsMin: 55 },
  { skill: 'music_production', label: 'Music Production', baseRate: 60, maxRate: 300, smartsMin: 35 },
];

const MENTOR_NAMES = [
  'Richard Chen', 'Patricia Okafor', 'James Whitfield', 'Maria Santos',
  'David Kim', 'Sarah Blackwell', 'Michael Torres', 'Angela Reeves',
  'Robert Nakamura', 'Jennifer Walsh', 'Thomas Adeyemi', 'Lisa Huang',
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

export function createCareerSlice(set, get) {
  return {
    // ─── Career State ────────────────────────────────────────────────────────
    currentJob: null,
    jobPerformance: 50,
    jobYearsInRole: 0,
    jobYearsInCompany: 0,
    jobHoursPerWeek: 40,
    supervisorRelationship: 50,
    isRetired: false,
    pension: 0,
    partTimeJob: null,
    sideHustle: null,
    educationLevel: null,
    enrolledSchool: null,
    schoolYearsRemaining: 0,
    fame: 0,
    mentor: null,
    completedEducation: [],
    freelanceGig: null,

    // ─── Actions ─────────────────────────────────────────────────────────────

    applyForJob: (jobId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.isRetired) return { ok: false, reason: 'You are retired.' };
      if (state.enrolledSchool) return { ok: false, reason: 'You are currently in school.' };

      const job = JOBS.find((j) => j.id === jobId);
      if (!job) return { ok: false, reason: 'Job not found.' };

      if (state.age < job.minAge) return { ok: false, reason: `Must be at least ${job.minAge} years old.` };
      if (state.stats.smarts < job.smartsRequired) return { ok: false, reason: 'Not smart enough for this position.' };
      if (state.stats.looks < job.looksRequired) return { ok: false, reason: 'Does not meet appearance requirements.' };

      if (job.minEducation) {
        const hasEdu = state.completedEducation.includes(job.minEducation);
        if (!hasEdu) return { ok: false, reason: `Requires ${EDUCATION_LEVELS.find((e) => e.id === job.minEducation)?.label || job.minEducation}.` };
      }

      const smartsBonus = (state.stats.smarts - job.smartsRequired) / 100;
      const looksBonus = job.looksRequired > 0 ? (state.stats.looks - job.looksRequired) / 200 : 0;
      const baseChance = 0.45 + smartsBonus + looksBonus;
      const hired = chance(clamp(baseChance, 0.1, 0.9));

      if (!hired) {
        set({ stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(2, 5)) } });
        return { ok: true, outcome: `${job.title} rejected your application.`, title: 'Job Application', emoji: '❌' };
      }

      const mentorRoll = chance(0.3);
      const newMentor = mentorRoll ? { name: pick(MENTOR_NAMES), quality: rand(40, 90), yearsActive: 0 } : state.mentor;

      set({
        currentJob: job,
        jobPerformance: 50,
        jobYearsInRole: 0,
        jobYearsInCompany: 0,
        jobHoursPerWeek: 40,
        supervisorRelationship: rand(40, 70),
        mentor: newMentor,
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(5, 10)) },
      });
      return { ok: true, outcome: `You were hired as a ${job.title}! Starting salary: $${job.baseSalary.toLocaleString()}/yr.`, title: 'Hired!', emoji: '🎉' };
    },

    workHard: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.currentJob) return { ok: false, reason: 'You do not have a job.' };

      const perfGain = rand(4, 10);
      const supGain = rand(1, 5);
      const happLoss = rand(1, 4);
      const healthLoss = rand(0, 2);

      set({
        jobPerformance: clamp(state.jobPerformance + perfGain),
        supervisorRelationship: clamp(state.supervisorRelationship + supGain),
        jobHoursPerWeek: Math.min(70, state.jobHoursPerWeek + rand(1, 3)),
        stats: {
          ...state.stats,
          happiness: clamp(state.stats.happiness - happLoss),
          health: clamp(state.stats.health - healthLoss),
        },
      });
      return { ok: true, outcome: 'You put in extra hours and impressed your supervisor.', title: 'Worked Hard', emoji: '💪' };
    },

    slackOff: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.currentJob) return { ok: false, reason: 'You do not have a job.' };

      const perfLoss = rand(3, 8);
      const supLoss = rand(2, 6);
      const happGain = rand(2, 6);

      const caught = chance(0.25);
      let outcome = 'You took it easy today. Felt good.';
      let extraSupLoss = 0;
      if (caught) {
        extraSupLoss = rand(5, 10);
        outcome = 'Your supervisor caught you slacking. Not a good look.';
      }

      set({
        jobPerformance: clamp(state.jobPerformance - perfLoss),
        supervisorRelationship: clamp(state.supervisorRelationship - supLoss - extraSupLoss),
        jobHoursPerWeek: Math.max(38, state.jobHoursPerWeek - rand(1, 3)),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + happGain) },
      });
      return { ok: true, outcome, title: 'Slacked Off', emoji: '😴' };
    },

    askForRaise: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.currentJob) return { ok: false, reason: 'You do not have a job.' };

      const raiseProb = PROMOTION_FORMULAS.raiseChance(state.jobPerformance, state.supervisorRelationship, state.jobYearsInRole);
      const got = chance(raiseProb);

      if (got) {
        const raisePercent = rand(5, 15);
        const newSalary = Math.round(state.currentJob.baseSalary * (1 + raisePercent / 100));
        const updatedJob = { ...state.currentJob, baseSalary: newSalary };
        set({
          currentJob: updatedJob,
          supervisorRelationship: clamp(state.supervisorRelationship - rand(0, 3)),
          stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(5, 10)) },
        });
        return { ok: true, outcome: `You got a ${raisePercent}% raise! New salary: $${newSalary.toLocaleString()}/yr.`, title: 'Raise Approved', emoji: '💰' };
      }

      set({
        supervisorRelationship: clamp(state.supervisorRelationship - rand(3, 8)),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(2, 5)) },
      });
      return { ok: true, outcome: 'Your request for a raise was denied.', title: 'Raise Denied', emoji: '👎' };
    },

    askForPromotion: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.currentJob) return { ok: false, reason: 'You do not have a job.' };
      if (!state.currentJob.promotionPath || state.currentJob.promotionPath.length === 0) {
        return { ok: false, reason: 'No promotion available from this position.' };
      }

      const promoProb = PROMOTION_FORMULAS.calculate(
        state.jobPerformance,
        state.supervisorRelationship,
        state.jobYearsInRole,
        state.stats.smarts,
        state.currentJob.yearsToPromote
      );
      const promoted = chance(clamp(promoProb, 0.05, 0.85));

      if (promoted) {
        const nextJobId = pick(state.currentJob.promotionPath);
        const nextJob = JOBS.find((j) => j.id === nextJobId);
        if (!nextJob) return { ok: false, reason: 'Promotion path broken.' };

        set({
          currentJob: nextJob,
          jobPerformance: 50,
          jobYearsInRole: 0,
          jobYearsInCompany: state.jobYearsInCompany,
          supervisorRelationship: rand(45, 65),
          stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(8, 15)) },
        });
        return { ok: true, outcome: `Promoted to ${nextJob.title}! New salary: $${nextJob.baseSalary.toLocaleString()}/yr.`, title: 'Promoted!', emoji: '🚀' };
      }

      set({
        supervisorRelationship: clamp(state.supervisorRelationship - rand(2, 6)),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness - rand(3, 6)) },
      });
      return { ok: true, outcome: 'Your promotion request was turned down. Keep at it.', title: 'Promotion Denied', emoji: '😤' };
    },

    quitJob: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.currentJob) return { ok: false, reason: 'You do not have a job.' };

      const oldTitle = state.currentJob.title;
      set({
        currentJob: null,
        jobPerformance: 50,
        jobYearsInRole: 0,
        jobYearsInCompany: 0,
        jobHoursPerWeek: 40,
        supervisorRelationship: 50,
        mentor: null,
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(0, 5)) },
      });
      return { ok: true, outcome: `You quit your job as ${oldTitle}. Freedom… and uncertainty.`, title: 'Quit Job', emoji: '🚪' };
    },

    retireFromJob: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.currentJob) return { ok: false, reason: 'You do not have a job.' };
      if (state.age < 50) return { ok: false, reason: 'Too young to retire (minimum age 50).' };

      const yearsWorked = state.jobYearsInCompany;
      const pensionRate = Math.min(0.7, 0.02 * yearsWorked);
      const yearlyPension = Math.round(state.currentJob.baseSalary * pensionRate);

      set({
        currentJob: null,
        isRetired: true,
        pension: yearlyPension,
        jobPerformance: 0,
        jobYearsInRole: 0,
        jobYearsInCompany: 0,
        jobHoursPerWeek: 0,
        supervisorRelationship: 0,
        mentor: null,
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(10, 20)) },
      });
      return { ok: true, outcome: `You retired with a pension of $${yearlyPension.toLocaleString()}/yr. Enjoy the golden years.`, title: 'Retired', emoji: '🏖️' };
    },

    goToSchool: (level) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.enrolledSchool) return { ok: false, reason: 'Already enrolled in school.' };

      const school = EDUCATION_LEVELS.find((e) => e.id === level);
      if (!school) return { ok: false, reason: 'Unknown education level.' };

      if (state.age < school.minAge) return { ok: false, reason: `Must be at least ${school.minAge} to enroll.` };
      if (state.stats.smarts < school.minSmarts) return { ok: false, reason: 'Not smart enough to be accepted.' };
      if (state.completedEducation.includes(level)) return { ok: false, reason: 'You already completed this education.' };

      if (state.money < school.cost) return { ok: false, reason: `Cannot afford tuition ($${school.cost.toLocaleString()}).` };

      const prereqs = {
        community_college: [],
        bachelors_arts: ['high_school'],
        bachelors_science: ['high_school'],
        masters: ['bachelors_arts', 'bachelors_science'],
        phd: ['masters'],
        med_school: ['bachelors_science'],
        law_school: ['bachelors_arts', 'bachelors_science'],
        military_academy: ['high_school'],
      };

      const required = prereqs[level] || [];
      if (required.length > 0 && !required.some((r) => state.completedEducation.includes(r))) {
        return { ok: false, reason: `Requires one of: ${required.map((r) => EDUCATION_LEVELS.find((e) => e.id === r)?.label || r).join(', ')}.` };
      }

      set({
        enrolledSchool: level,
        schoolYearsRemaining: school.duration,
        money: Math.round(state.money - school.cost),
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(2, 5)) },
      });
      return { ok: true, outcome: `Enrolled in ${school.label}! ${school.duration} years to go. Tuition: $${school.cost.toLocaleString()}.`, title: 'Enrolled', emoji: school.emoji };
    },

    graduate: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (!state.enrolledSchool) return { ok: false, reason: 'Not enrolled in any school.' };
      if (state.schoolYearsRemaining > 0) return { ok: false, reason: `Still ${state.schoolYearsRemaining} year(s) remaining.` };

      const school = EDUCATION_LEVELS.find((e) => e.id === state.enrolledSchool);
      const label = school ? school.label : state.enrolledSchool;

      set({
        completedEducation: [...state.completedEducation, state.enrolledSchool],
        educationLevel: state.enrolledSchool,
        enrolledSchool: null,
        schoolYearsRemaining: 0,
        stats: {
          ...state.stats,
          smarts: clamp(state.stats.smarts + rand(3, 8)),
          happiness: clamp(state.stats.happiness + rand(8, 15)),
        },
      });
      return { ok: true, outcome: `Graduated from ${label}! Your knowledge and credentials have grown.`, title: 'Graduated!', emoji: '🎓' };
    },

    startSideHustle: (type) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.sideHustle) return { ok: false, reason: 'You already have a side hustle. Quit it first.' };
      if (state.age < 16) return { ok: false, reason: 'Too young for a side hustle.' };

      const hustle = SIDE_HUSTLE_TYPES.find((h) => h.type === type);
      if (!hustle) return { ok: false, reason: 'Unknown side hustle type.' };

      set({
        sideHustle: {
          type: hustle.type,
          label: hustle.label,
          followers: 0,
          monthlyIncome: hustle.startIncome,
          growthRate: hustle.growthRate,
          maxIncome: hustle.maxIncome,
        },
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(2, 5)) },
      });
      return { ok: true, outcome: `Started a ${hustle.label}! Income will grow over time.`, title: 'Side Hustle Started', emoji: '🚀' };
    },

    tryFreelance: (skill) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.freelanceGig) return { ok: false, reason: 'Already freelancing. Quit first.' };
      if (state.age < 18) return { ok: false, reason: 'Too young to freelance.' };

      const gig = FREELANCE_SKILLS.find((f) => f.skill === skill);
      if (!gig) return { ok: false, reason: 'Unknown freelance skill.' };

      if (state.stats.smarts < gig.smartsMin) return { ok: false, reason: `Need at least ${gig.smartsMin} smarts for ${gig.label}.` };

      const startRate = gig.baseRate + rand(0, 15);
      const monthlyHours = rand(20, 60);
      const monthlyIncome = Math.round(startRate * monthlyHours);

      set({
        freelanceGig: {
          skill: gig.skill,
          label: gig.label,
          hourlyRate: startRate,
          monthlyHours,
          monthlyIncome,
          reputation: 30,
          maxRate: gig.maxRate,
        },
        stats: { ...state.stats, happiness: clamp(state.stats.happiness + rand(3, 6)) },
      });
      return { ok: true, outcome: `Started freelancing as a ${gig.label}! Earning ~$${monthlyIncome}/mo.`, title: 'Freelancing', emoji: '💻' };
    },

    careerAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;

      let moneyDelta = 0;
      let happDelta = 0;
      let smartsDelta = 0;
      let healthDelta = 0;
      let newJob = state.currentJob;
      let newPerf = state.jobPerformance;
      let newSupRel = state.supervisorRelationship;
      let newYearsInRole = state.jobYearsInRole;
      let newYearsInCompany = state.jobYearsInCompany;
      let newMentor = state.mentor;
      let newFame = state.fame;
      let newSideHustle = state.sideHustle;
      let newFreelance = state.freelanceGig;
      let newSchoolYears = state.schoolYearsRemaining;
      let fired = false;
      let promoted = false;
      let gotRaise = false;

      // ── Job income + performance review ──────────────────────────────────
      if (state.currentJob) {
        moneyDelta += state.currentJob.baseSalary;
        newYearsInRole += 1;
        newYearsInCompany += 1;

        // Natural performance drift
        const perfDrift = rand(-3, 3);
        newPerf = clamp(newPerf + perfDrift);

        // Supervisor relationship drift
        const supDrift = rand(-2, 2);
        newSupRel = clamp(newSupRel + supDrift);

        // Hours affect health/happiness
        if (state.jobHoursPerWeek > 55) {
          healthDelta -= rand(1, 3);
          happDelta -= rand(1, 2);
        }

        // Annual review: fire check
        const fireProb = PROMOTION_FORMULAS.fireChance(newPerf, newSupRel);
        if (chance(fireProb)) {
          fired = true;
          newJob = null;
          newPerf = 50;
          newYearsInRole = 0;
          newYearsInCompany = 0;
          newSupRel = 50;
          newMentor = null;
          happDelta -= rand(10, 20);
        }

        // Annual review: auto-promotion check (if not fired)
        if (!fired && state.currentJob.promotionPath.length > 0) {
          const promoProb = PROMOTION_FORMULAS.calculate(newPerf, newSupRel, newYearsInRole, state.stats.smarts, state.currentJob.yearsToPromote) * 0.4;
          if (chance(promoProb)) {
            const nextJobId = pick(state.currentJob.promotionPath);
            const nextJob = JOBS.find((j) => j.id === nextJobId);
            if (nextJob) {
              promoted = true;
              newJob = nextJob;
              newPerf = 50;
              newYearsInRole = 0;
              newSupRel = rand(45, 65);
              happDelta += rand(8, 12);
            }
          }
        }

        // Annual review: auto-raise check (if not fired and not promoted)
        if (!fired && !promoted) {
          const raiseProb = PROMOTION_FORMULAS.raiseChance(newPerf, newSupRel, newYearsInRole) * 0.3;
          if (chance(raiseProb)) {
            gotRaise = true;
            const raisePercent = rand(2, 8);
            newJob = { ...newJob, baseSalary: Math.round(newJob.baseSalary * (1 + raisePercent / 100)) };
            happDelta += rand(3, 6);
          }
        }

        // Fame from certain categories
        if (['arts', 'sports', 'fame', 'royalty'].includes(state.currentJob.category)) {
          const fameGain = state.currentJob.baseSalary > 500000 ? rand(3, 8) : rand(1, 3);
          newFame = clamp(newFame + fameGain);
        }
      }

      // ── Pension income ───────────────────────────────────────────────────
      if (state.isRetired && state.pension > 0) {
        moneyDelta += state.pension;
      }

      // ── Side hustle growth ───────────────────────────────────────────────
      if (state.sideHustle) {
        const hustle = state.sideHustle;
        const growth = chance(0.7) ? hustle.monthlyIncome * hustle.growthRate : -hustle.monthlyIncome * 0.1;
        const newMonthly = clamp(Math.round(hustle.monthlyIncome + growth), 0, hustle.maxIncome);
        const newFollowers = hustle.followers + rand(50, 500);
        newSideHustle = { ...hustle, monthlyIncome: newMonthly, followers: newFollowers };
        moneyDelta += newMonthly * 12;

        // Small chance hustle dies
        if (chance(0.05) && newMonthly < 100) {
          newSideHustle = null;
          happDelta -= rand(3, 6);
        }
      }

      // ── Freelance growth ─────────────────────────────────────────────────
      if (state.freelanceGig) {
        const gig = state.freelanceGig;
        const repGain = rand(3, 10);
        const newRep = clamp(gig.reputation + repGain);
        const rateGrowth = chance(0.5) ? rand(2, 8) : 0;
        const newRate = Math.min(gig.maxRate, gig.hourlyRate + rateGrowth);
        const newHours = clamp(gig.monthlyHours + rand(-5, 5), 10, 80);
        const newMonthly = Math.round(newRate * newHours);
        newFreelance = { ...gig, reputation: newRep, hourlyRate: newRate, monthlyHours: newHours, monthlyIncome: newMonthly };
        moneyDelta += newMonthly * 12;
      }

      // ── School progress ──────────────────────────────────────────────────
      if (state.enrolledSchool && state.schoolYearsRemaining > 0) {
        newSchoolYears = state.schoolYearsRemaining - 1;
        smartsDelta += rand(2, 5);
        happDelta -= rand(1, 3); // school is stressful
      }

      // ── Mentor relationship ──────────────────────────────────────────────
      if (newMentor && newJob) {
        newMentor = { ...newMentor, yearsActive: newMentor.yearsActive + 1 };
        const mentorBonus = Math.round(newMentor.quality / 20);
        newPerf = clamp(newPerf + mentorBonus);
        smartsDelta += rand(0, 2);

        // Mentor may leave after several years
        if (newMentor.yearsActive > 5 && chance(0.2)) {
          newMentor = null;
        }
      }

      // ── Fame decay ───────────────────────────────────────────────────────
      if (newFame > 0 && !state.currentJob) {
        newFame = clamp(newFame - rand(2, 5));
      }

      // ── Apply deltas ─────────────────────────────────────────────────────
      const newStats = {
        ...state.stats,
        happiness: clamp(state.stats.happiness + happDelta),
        smarts: clamp(state.stats.smarts + smartsDelta),
        health: clamp(state.stats.health + healthDelta),
      };

      set({
        currentJob: newJob,
        jobPerformance: newPerf,
        jobYearsInRole: newYearsInRole,
        jobYearsInCompany: newYearsInCompany,
        supervisorRelationship: newSupRel,
        mentor: newMentor,
        fame: newFame,
        sideHustle: newSideHustle,
        freelanceGig: newFreelance,
        schoolYearsRemaining: newSchoolYears,
        money: Math.round(state.money + moneyDelta),
        stats: newStats,
      });
    },
  };
}
