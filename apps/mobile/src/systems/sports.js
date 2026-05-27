/**
 * @file sports.js — Professional Sports system for Another Life
 * @description Full pro athlete simulation: 7 team sports, 21 leagues, tryouts, contracts,
 * trades, championships, MVP awards, Hall of Fame, doping, injuries, and retirement.
 * Exports a zustand slice factory (createSportsSlice) plus static data tables.
 *
 * Usage: merge into the root store via `...createSportsSlice(set, get)`
 *
 * ─── State Keys ──────────────────────────────────────────────────────────────
 * @property {object|null} sportsCareer - Active sports career object or null
 * @property {string|null} sportsCareer.sport - Sport id from SPORTS_LIST
 * @property {string|null} sportsCareer.leagueId - League id from LEAGUES
 * @property {string|null} sportsCareer.teamId - Team id within league
 * @property {string|null} sportsCareer.position - Position name
 * @property {number} sportsCareer.greatness - 0-100 composite stat
 * @property {number} sportsCareer.fitness - 0-100
 * @property {number} sportsCareer.respect - 0-100
 * @property {object} sportsCareer.skills - Sport-specific skill map {skillName: 0-100}
 * @property {number} sportsCareer.contractYears - Years remaining on contract
 * @property {number} sportsCareer.salary - Annual salary
 * @property {number} sportsCareer.seasonsPlayed - Total seasons in career
 * @property {number} sportsCareer.championships - Championship count
 * @property {number} sportsCareer.mvpAwards - MVP award count
 * @property {boolean} sportsCareer.isDoping - Currently using PEDs
 * @property {number} sportsCareer.banYearsLeft - Years banned remaining
 * @property {object|null} sportsCareer.injury - Current injury or null
 * @property {boolean} sportsCareer.hallOfFame - Inducted into HoF
 * @property {boolean} sportsCareer.retired - Retired from sports
 * @property {number} sportsCareer.retiredAge - Age at retirement
 * @property {boolean} sportsCareer.onSchoolTeam - Currently on school team
 *
 * ─── Action Signatures ───────────────────────────────────────────────────────
 * @function joinSchoolTeam(sportId) → {ok, outcome, title, emoji}
 * @function requestTryout(leagueId, teamId, position) → {ok, outcome, title, emoji}
 * @function acceptDraftOffer() → {ok, outcome, title, emoji}
 * @function trainSkill(skillName) → {ok, outcome, title, emoji}
 * @function requestTrade(targetTeamId) → {ok, outcome, title, emoji}
 * @function usePerformanceEnhancer() → {ok, outcome, title, emoji}
 * @function handleDopingTest(choice) → {ok, outcome, title, emoji}
 * @function handleInjury(choice) → {ok, outcome, title, emoji}
 * @function handleBribe(choice) → {ok, outcome, title, emoji}
 * @function retireFromSports() → {ok, outcome, title, emoji}
 * @function sportsAnnualTick() → void (called by ageUp)
 *
 * @author Another Life
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** @param {number} val @param {number} min @param {number} max @returns {number} */
function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

/** @param {number} a @param {number} b @returns {number} */
function rand(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

/** @param {number} p @returns {boolean} */
function chance(p) {
  return Math.random() < p;
}

/** @param {any[]} arr @returns {any} */
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Static Data: SPORTS_LIST ────────────────────────────────────────────────

/** @type {Array<{id: string, label: string, emoji: string, requiresUniversity: boolean, positions: string[], skills: string[], retirementAge: number, baseSalaryRange: [number, number]}>} */
export const SPORTS_LIST = [
  {
    id: 'american_football',
    label: 'American Football',
    emoji: '🏈',
    requiresUniversity: true,
    positions: ['Quarterback', 'Running Back', 'Wide Receiver', 'Tight End', 'Linebacker', 'Cornerback', 'Safety', 'Defensive End'],
    skills: ['Passing', 'Rushing', 'Catching', 'Blocking', 'Tackling', 'Celebrations'],
    retirementAge: 38,
    baseSalaryRange: [800000, 15000000],
  },
  {
    id: 'basketball',
    label: 'Basketball',
    emoji: '🏀',
    requiresUniversity: false,
    positions: ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'],
    skills: ['Defending', 'Dribbling', 'Passing', 'Rebounding', 'Shooting', 'Tricks', 'Celebrations'],
    retirementAge: 38,
    baseSalaryRange: [900000, 20000000],
  },
  {
    id: 'baseball',
    label: 'Baseball',
    emoji: '⚾',
    requiresUniversity: false,
    positions: ['Pitcher', 'Catcher', 'First Baseman', 'Shortstop', 'Outfielder'],
    skills: ['Base Running', 'Catching', 'Fielding', 'Hitting', 'Throwing', 'Celebrations'],
    retirementAge: 40,
    baseSalaryRange: [700000, 18000000],
  },
  {
    id: 'hockey',
    label: 'Hockey',
    emoji: '🏒',
    requiresUniversity: false,
    positions: ['Center', 'Winger', 'Defenseman', 'Goaltender'],
    skills: ['Defending', 'Passing', 'Shooting', 'Skating', 'Stick Handling', 'Tricks', 'Celebrations'],
    retirementAge: 38,
    baseSalaryRange: [700000, 12000000],
  },
  {
    id: 'soccer',
    label: 'Soccer',
    emoji: '⚽',
    requiresUniversity: false,
    positions: ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'],
    skills: ['Defending', 'Dribbling', 'Headers', 'Passing', 'Shooting', 'Tricks', 'Celebrations'],
    retirementAge: 36,
    baseSalaryRange: [500000, 25000000],
  },
  {
    id: 'rugby',
    label: 'Rugby',
    emoji: '🏉',
    requiresUniversity: false,
    positions: ['Hooker', 'Prop', 'Lock', 'Flanker', 'Scrum-half', 'Fly-half', 'Winger', 'Fullback'],
    skills: ['Tackling', 'Passing', 'Kicking', 'Rucking', 'Sprinting', 'Celebrations'],
    retirementAge: 36,
    baseSalaryRange: [200000, 3000000],
  },
  {
    id: 'volleyball',
    label: 'Volleyball',
    emoji: '🏐',
    requiresUniversity: false,
    positions: ['Setter', 'Outside Hitter', 'Middle Blocker', 'Libero', 'Opposite Hitter'],
    skills: ['Blocking', 'Bumping', 'Digging', 'Serving', 'Setting', 'Spiking', 'Celebrations'],
    retirementAge: 36,
    baseSalaryRange: [150000, 2000000],
  },
];

// ─── Static Data: LEAGUES ────────────────────────────────────────────────────

/** @type {Array<{id: string, sport: string, label: string, country: string, gender: string, teams: Array<{id: string, name: string, strength: number}>}>} */
export const LEAGUES = [
  {
    id: 'bfl', sport: 'american_football', label: 'BitLife Football League', country: 'US', gender: 'male',
    teams: [
      { id: 'sf_homeless', name: 'San Francisco Homeless', strength: rand(60, 90) },
      { id: 'bos_teabaggers', name: 'Boston Teabaggers', strength: rand(60, 90) },
      { id: 'ny_rats', name: 'New York Rats', strength: rand(60, 90) },
      { id: 'chi_deep_dish', name: 'Chicago Deep Dish', strength: rand(60, 90) },
      { id: 'dal_oilmen', name: 'Dallas Oilmen', strength: rand(60, 90) },
      { id: 'la_smog', name: 'Los Angeles Smog', strength: rand(60, 90) },
      { id: 'mia_sunburns', name: 'Miami Sunburns', strength: rand(60, 90) },
      { id: 'den_altitude', name: 'Denver Altitude', strength: rand(60, 90) },
      { id: 'det_motors', name: 'Detroit Motors', strength: rand(60, 90) },
      { id: 'gb_cheeseheads', name: 'Green Bay Cheeseheads', strength: rand(60, 90) },
      { id: 'atl_peaches', name: 'Atlanta Peaches', strength: rand(60, 90) },
      { id: 'sea_rain', name: 'Seattle Rain', strength: rand(60, 90) },
      { id: 'phi_liberty', name: 'Philadelphia Liberty', strength: rand(60, 90) },
      { id: 'pit_steel', name: 'Pittsburgh Steel', strength: rand(60, 90) },
      { id: 'bal_crabs', name: 'Baltimore Crabs', strength: rand(60, 90) },
      { id: 'min_frost', name: 'Minnesota Frost', strength: rand(60, 90) },
    ],
  },
  {
    id: 'bba', sport: 'basketball', label: 'BitLife Basketball Association', country: 'US', gender: 'male',
    teams: [
      { id: 'la_stars', name: 'Los Angeles Stars', strength: rand(60, 90) },
      { id: 'ny_ballers', name: 'New York Ballers', strength: rand(60, 90) },
      { id: 'chi_winds', name: 'Chicago Winds', strength: rand(60, 90) },
      { id: 'bos_scholars', name: 'Boston Scholars', strength: rand(60, 90) },
      { id: 'mia_heat_wave', name: 'Miami Heat Wave', strength: rand(60, 90) },
      { id: 'gs_techies', name: 'Golden State Techies', strength: rand(60, 90) },
      { id: 'hou_rockets_fuel', name: 'Houston Rocket Fuel', strength: rand(60, 90) },
      { id: 'phx_cacti', name: 'Phoenix Cacti', strength: rand(60, 90) },
      { id: 'mil_brewskis', name: 'Milwaukee Brewskis', strength: rand(60, 90) },
      { id: 'den_nuggets_gold', name: 'Denver Gold Nuggets', strength: rand(60, 90) },
    ],
  },
  {
    id: 'bwba', sport: 'basketball', label: "BitLife Women's Basketball Association", country: 'US', gender: 'female',
    teams: [
      { id: 'la_sparks_w', name: 'Los Angeles Sparks', strength: rand(55, 85) },
      { id: 'ny_liberty_w', name: 'New York Liberty', strength: rand(55, 85) },
      { id: 'chi_sky_w', name: 'Chicago Sky High', strength: rand(55, 85) },
      { id: 'sea_storm_w', name: 'Seattle Storm Front', strength: rand(55, 85) },
      { id: 'lv_aces_w', name: 'Las Vegas Aces High', strength: rand(55, 85) },
      { id: 'min_lynx_w', name: 'Minnesota Lynx', strength: rand(55, 85) },
    ],
  },
  {
    id: 'bml', sport: 'baseball', label: 'BitLife Major League', country: 'US', gender: 'male',
    teams: [
      { id: 'ny_sluggers', name: 'New York Sluggers', strength: rand(60, 90) },
      { id: 'la_dodgeballs', name: 'Los Angeles Dodgeballs', strength: rand(60, 90) },
      { id: 'chi_cubs_scouts', name: 'Chicago Cub Scouts', strength: rand(60, 90) },
      { id: 'bos_beans', name: 'Boston Baked Beans', strength: rand(60, 90) },
      { id: 'hou_astros_nauts', name: 'Houston Astronauts', strength: rand(60, 90) },
      { id: 'atl_hammers', name: 'Atlanta Hammers', strength: rand(60, 90) },
      { id: 'sf_miners', name: 'San Francisco Miners', strength: rand(60, 90) },
      { id: 'stl_arches', name: 'St. Louis Arches', strength: rand(60, 90) },
      { id: 'sd_surfers', name: 'San Diego Surfers', strength: rand(60, 90) },
      { id: 'phi_founders', name: 'Philadelphia Founders', strength: rand(60, 90) },
    ],
  },
  {
    id: 'bhl', sport: 'hockey', label: 'BitLife Hockey League', country: 'US', gender: 'male',
    teams: [
      { id: 'tor_icicles', name: 'Toronto Icicles', strength: rand(60, 90) },
      { id: 'mon_poutines', name: 'Montreal Poutines', strength: rand(60, 90) },
      { id: 'bos_brawlers', name: 'Boston Brawlers', strength: rand(60, 90) },
      { id: 'det_gears', name: 'Detroit Gears', strength: rand(60, 90) },
      { id: 'chi_blizzards', name: 'Chicago Blizzards', strength: rand(60, 90) },
      { id: 'pit_penguins_ice', name: 'Pittsburgh Ice Penguins', strength: rand(60, 90) },
      { id: 'ny_rangers_park', name: 'New York Park Rangers', strength: rand(60, 90) },
      { id: 'col_avalanche_co', name: 'Colorado Snow Slide', strength: rand(60, 90) },
      { id: 'tb_bolts', name: 'Tampa Bay Bolts', strength: rand(60, 90) },
      { id: 'edm_drillers', name: 'Edmonton Drillers', strength: rand(60, 90) },
    ],
  },
  {
    id: 'epl', sport: 'soccer', label: 'Premier League', country: 'UK', gender: 'male',
    teams: [
      { id: 'lon_gunners', name: 'London Gunners', strength: rand(65, 92) },
      { id: 'man_reds', name: 'Manchester Reds', strength: rand(65, 92) },
      { id: 'liv_birds', name: 'Liverpool Birds', strength: rand(65, 92) },
      { id: 'lon_blues', name: 'London Blues', strength: rand(65, 92) },
      { id: 'man_oil', name: 'Manchester Oil Money', strength: rand(65, 92) },
      { id: 'tot_roosters', name: 'Tottenham Roosters', strength: rand(65, 92) },
      { id: 'new_geordies', name: 'Newcastle Geordies', strength: rand(65, 92) },
      { id: 'ast_villains', name: 'Aston Villains', strength: rand(65, 92) },
      { id: 'wh_irons', name: 'West Ham Irons', strength: rand(65, 92) },
      { id: 'bri_seagulls', name: 'Brighton Seagulls', strength: rand(65, 92) },
    ],
  },
  {
    id: 'liga_esp', sport: 'soccer', label: 'Liga Español', country: 'Spain', gender: 'male',
    teams: [
      { id: 'mad_royals', name: 'Madrid Royals', strength: rand(70, 95) },
      { id: 'bar_catalans', name: 'Barcelona Catalans', strength: rand(70, 95) },
      { id: 'atm_mattresses', name: 'Atletico Mattresses', strength: rand(60, 85) },
      { id: 'sev_oranges', name: 'Sevilla Oranges', strength: rand(55, 80) },
      { id: 'val_bats', name: 'Valencia Bats', strength: rand(55, 80) },
      { id: 'bil_basques', name: 'Bilbao Basques', strength: rand(55, 80) },
      { id: 'bet_olives', name: 'Betis Olives', strength: rand(50, 75) },
      { id: 'soc_txuris', name: 'San Sebastian Txuris', strength: rand(55, 80) },
      { id: 'vil_submarines', name: 'Villarreal Submarines', strength: rand(50, 75) },
      { id: 'cel_celts', name: 'Vigo Celts', strength: rand(50, 75) },
    ],
  },
  {
    id: 'camp_ita', sport: 'soccer', label: 'Campionato Italiano', country: 'Italy', gender: 'male',
    teams: [
      { id: 'mil_rossoneri', name: 'Milan Rossoneri', strength: rand(65, 90) },
      { id: 'tur_zebras', name: 'Turin Zebras', strength: rand(65, 90) },
      { id: 'mil_nerazzurri', name: 'Milan Nerazzurri', strength: rand(65, 90) },
      { id: 'nap_pizza', name: 'Naples Pizza Boys', strength: rand(60, 88) },
      { id: 'rom_wolves', name: 'Rome Wolves', strength: rand(55, 80) },
      { id: 'rom_eagles', name: 'Rome Eagles', strength: rand(50, 75) },
      { id: 'fio_violets', name: 'Florence Violets', strength: rand(50, 75) },
      { id: 'ata_goddess', name: 'Bergamo Goddess', strength: rand(55, 80) },
      { id: 'bol_reds', name: 'Bologna Reds', strength: rand(50, 75) },
      { id: 'gen_gryphons', name: 'Genoa Gryphons', strength: rand(45, 70) },
    ],
  },
  {
    id: 'deut_liga', sport: 'soccer', label: 'Deutsche Liga', country: 'Germany', gender: 'male',
    teams: [
      { id: 'mun_bavarians', name: 'Munich Bavarians', strength: rand(75, 95) },
      { id: 'dort_bees', name: 'Dortmund Bees', strength: rand(65, 88) },
      { id: 'lei_bulls', name: 'Leipzig Bulls', strength: rand(60, 82) },
      { id: 'lev_chemists', name: 'Leverkusen Chemists', strength: rand(60, 85) },
      { id: 'fra_eagles_de', name: 'Frankfurt Eagles', strength: rand(55, 78) },
      { id: 'ber_old_lady', name: 'Berlin Old Lady', strength: rand(50, 75) },
      { id: 'bre_werders', name: 'Bremen Werders', strength: rand(45, 70) },
      { id: 'stut_swabians', name: 'Stuttgart Swabians', strength: rand(55, 78) },
      { id: 'wol_wolves_de', name: 'Wolfsburg Wolves', strength: rand(50, 75) },
      { id: 'glad_foals', name: 'Gladbach Foals', strength: rand(50, 75) },
    ],
  },
  {
    id: 'camp_bra', sport: 'soccer', label: 'Campeonato Brasileiro', country: 'Brazil', gender: 'male',
    teams: [
      { id: 'sp_tricolor', name: 'São Paulo Tricolor', strength: rand(60, 85) },
      { id: 'rj_flamengo_vultures', name: 'Rio Vultures', strength: rand(65, 88) },
      { id: 'sp_corinthians_musks', name: 'São Paulo Musketeers', strength: rand(60, 85) },
      { id: 'sp_palmeiras_pigs', name: 'São Paulo Pigs', strength: rand(60, 85) },
      { id: 'rj_flu_powder', name: 'Rio Flu Powder', strength: rand(55, 80) },
      { id: 'bh_roosters', name: 'Belo Horizonte Roosters', strength: rand(55, 80) },
      { id: 'pa_gremio_guild', name: 'Porto Alegre Guild', strength: rand(55, 80) },
      { id: 'pa_inter_col', name: 'Porto Alegre Colorado', strength: rand(55, 80) },
      { id: 'santos_fish', name: 'Santos Fish', strength: rand(50, 75) },
      { id: 'rec_lions', name: 'Recife Lions', strength: rand(50, 75) },
    ],
  },
  {
    id: 'wsl', sport: 'soccer', label: "Women's Soccer League", country: 'US', gender: 'female',
    teams: [
      { id: 'por_thorns_w', name: 'Portland Thorns', strength: rand(55, 82) },
      { id: 'la_angel_city_w', name: 'LA Angel City', strength: rand(55, 82) },
      { id: 'was_spirit_w', name: 'Washington Spirit', strength: rand(55, 82) },
      { id: 'chi_stars_w', name: 'Chicago Red Stars', strength: rand(55, 82) },
      { id: 'sd_wave_w', name: 'San Diego Wave', strength: rand(55, 82) },
      { id: 'nc_courage_w', name: 'North Carolina Courage', strength: rand(55, 82) },
      { id: 'hou_dash_w', name: 'Houston Dash', strength: rand(55, 82) },
      { id: 'orl_pride_w', name: 'Orlando Pride', strength: rand(55, 82) },
    ],
  },
  {
    id: 'wel', sport: 'soccer', label: "Women's English League", country: 'UK', gender: 'female',
    teams: [
      { id: 'lon_gunners_w', name: 'London Gunners W', strength: rand(55, 82) },
      { id: 'lon_blues_w', name: 'London Blues W', strength: rand(55, 82) },
      { id: 'man_reds_w', name: 'Manchester Reds W', strength: rand(55, 82) },
      { id: 'man_oil_w', name: 'Manchester Oil W', strength: rand(55, 82) },
      { id: 'liv_birds_w', name: 'Liverpool Birds W', strength: rand(55, 82) },
      { id: 'bri_seagulls_w', name: 'Brighton Seagulls W', strength: rand(55, 82) },
    ],
  },
  {
    id: 'brl_au', sport: 'rugby', label: 'BitLife Rugby League', country: 'Australia', gender: 'male',
    teams: [
      { id: 'syd_roosters_r', name: 'Sydney Roosters', strength: rand(55, 85) },
      { id: 'mel_storm_r', name: 'Melbourne Storm', strength: rand(55, 85) },
      { id: 'bri_broncos_r', name: 'Brisbane Broncos', strength: rand(55, 85) },
      { id: 'can_raiders_r', name: 'Canberra Raiders', strength: rand(55, 85) },
      { id: 'per_sharks_r', name: 'Perth Sharks', strength: rand(55, 85) },
      { id: 'nz_warriors_r', name: 'New Zealand Warriors', strength: rand(55, 85) },
      { id: 'gc_titans_r', name: 'Gold Coast Titans', strength: rand(55, 85) },
      { id: 'new_knights_r', name: 'Newcastle Knights', strength: rand(55, 85) },
    ],
  },
  {
    id: 'bsl_uk', sport: 'rugby', label: 'BitLife Super League', country: 'UK', gender: 'male',
    teams: [
      { id: 'wig_warriors_r', name: 'Wigan Warriors', strength: rand(55, 82) },
      { id: 'lee_rhinos_r', name: 'Leeds Rhinos', strength: rand(55, 82) },
      { id: 'stl_saints_r', name: 'St Helens Saints', strength: rand(55, 82) },
      { id: 'war_wolves_r', name: 'Warrington Wolves', strength: rand(55, 82) },
      { id: 'hul_fc_r', name: 'Hull FC', strength: rand(55, 82) },
      { id: 'cat_dragons_r', name: 'Catalans Dragons', strength: rand(55, 82) },
    ],
  },
  {
    id: 'bvl', sport: 'volleyball', label: 'BitLife Volleyball League', country: 'US', gender: 'male',
    teams: [
      { id: 'la_spikers', name: 'Los Angeles Spikers', strength: rand(50, 80) },
      { id: 'chi_blockers', name: 'Chicago Blockers', strength: rand(50, 80) },
      { id: 'ny_setters', name: 'New York Setters', strength: rand(50, 80) },
      { id: 'mia_aces_v', name: 'Miami Aces', strength: rand(50, 80) },
      { id: 'dal_diggers', name: 'Dallas Diggers', strength: rand(50, 80) },
      { id: 'sf_servers', name: 'San Francisco Servers', strength: rand(50, 80) },
      { id: 'hou_hammers_v', name: 'Houston Hammers', strength: rand(50, 80) },
      { id: 'atl_nets', name: 'Atlanta Nets', strength: rand(50, 80) },
    ],
  },
];

// ─── Static Data: SPORTS_EVENTS ──────────────────────────────────────────────

/** @type {Array<{id: string, type: string, label: string, emoji: string}>} */
export const SPORTS_EVENTS = [
  { id: 'doping_test', type: 'doping', label: 'Called for a Doping Test', emoji: '🧪' },
  { id: 'bribe_offer', type: 'bribe', label: 'Match-Fixing Offer', emoji: '💵' },
  { id: 'injury_practice', type: 'injury', label: 'Injured During Practice', emoji: '🤕' },
  { id: 'injury_game', type: 'injury', label: 'Injured During Game', emoji: '🏥' },
  { id: 'trash_talk', type: 'social', label: 'Opponent Trash-Talked You', emoji: '🗣️' },
  { id: 'team_orgy', type: 'social', label: 'Teammate Organizes Party', emoji: '🎉' },
  { id: 'mvp_award', type: 'award', label: 'MVP Award', emoji: '🏆' },
  { id: 'ballon_dor', type: 'award', label: "Ballon d'Or", emoji: '⚽' },
  { id: 'championship_win', type: 'award', label: 'Championship Won', emoji: '🥇' },
  { id: 'hall_of_fame', type: 'award', label: 'Hall of Fame Induction', emoji: '🏛️' },
  { id: 'draft_offer', type: 'career', label: 'Draft Offer Received', emoji: '📋' },
  { id: 'contract_expired', type: 'career', label: 'Contract Expired', emoji: '📄' },
  { id: 'forced_retirement', type: 'career', label: 'Forced Retirement', emoji: '👴' },
  { id: 'teammate_doping', type: 'doping', label: 'Teammate Caught Doping', emoji: '💊' },
];

// ─── Injury Table ────────────────────────────────────────────────────────────

const INJURIES = [
  { name: 'Sprained Ankle', severity: 'minor', missedGames: 2 },
  { name: 'Pulled Hamstring', severity: 'minor', missedGames: 3 },
  { name: 'Bruised Ribs', severity: 'minor', missedGames: 2 },
  { name: 'Dislocated Shoulder', severity: 'moderate', missedGames: 6 },
  { name: 'Torn Meniscus', severity: 'moderate', missedGames: 8 },
  { name: 'Broken Wrist', severity: 'moderate', missedGames: 10 },
  { name: 'Torn ACL', severity: 'severe', missedGames: 20 },
  { name: 'Broken Leg', severity: 'severe', missedGames: 18 },
  { name: 'Herniated Disc', severity: 'severe', missedGames: 15 },
  { name: 'Concussion', severity: 'moderate', missedGames: 5 },
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

/**
 * Creates the sports career zustand slice.
 * @param {Function} set - Zustand set function
 * @param {Function} get - Zustand get function
 * @returns {object} Slice state and actions
 */
export function createSportsSlice(set, get) {
  return {
    // ─── Sports State ──────────────────────────────────────────────────────
    sportsCareer: null,

    // ─── Actions ───────────────────────────────────────────────────────────

    /**
     * Join a school sports team (ages 12-18).
     * @param {string} sportId - Sport id from SPORTS_LIST
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    joinSchoolTeam: (sportId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.age < 12 || state.age > 18) return { ok: false, reason: 'Must be between 12-18 to join a school team.' };
      if (state.sportsCareer?.onSchoolTeam) return { ok: false, reason: 'Already on a school team.' };

      const sport = SPORTS_LIST.find((s) => s.id === sportId);
      if (!sport) return { ok: false, reason: 'Unknown sport.' };

      const athleticism = state.stats?.athleticism ?? state.stats?.health ?? 50;
      if (athleticism < 30) return { ok: false, reason: 'Athleticism too low to make the team.' };

      const accepted = chance(0.5 + (athleticism / 200));
      if (!accepted) {
        return { ok: true, outcome: `You didn't make the ${sport.label} team. Keep training.`, title: 'Tryout Failed', emoji: '😞' };
      }

      const skills = {};
      sport.skills.forEach((s) => { skills[s] = rand(10, 30); });

      set({
        sportsCareer: {
          sport: sportId,
          leagueId: null,
          teamId: null,
          position: pick(sport.positions),
          greatness: rand(10, 25),
          fitness: clamp(athleticism),
          respect: 50,
          skills,
          contractYears: 0,
          salary: 0,
          seasonsPlayed: 0,
          championships: 0,
          mvpAwards: 0,
          isDoping: false,
          banYearsLeft: 0,
          injury: null,
          hallOfFame: false,
          retired: false,
          retiredAge: 0,
          onSchoolTeam: true,
        },
      });
      return { ok: true, outcome: `Made the school ${sport.label} team as ${state.sportsCareer?.position || pick(sport.positions)}!`, title: 'Made the Team!', emoji: sport.emoji };
    },

    /**
     * Request a tryout with a professional team.
     * @param {string} leagueId - League id
     * @param {string} teamId - Team id within league
     * @param {string} position - Desired position
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    requestTryout: (leagueId, teamId, position) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      if (state.sportsCareer?.leagueId && !state.sportsCareer.retired) return { ok: false, reason: 'Already on a professional team.' };
      if (state.age < 18) return { ok: false, reason: 'Must be at least 18.' };

      const league = LEAGUES.find((l) => l.id === leagueId);
      if (!league) return { ok: false, reason: 'Unknown league.' };

      const sport = SPORTS_LIST.find((s) => s.id === league.sport);
      if (!sport) return { ok: false, reason: 'Unknown sport.' };

      if (sport.requiresUniversity && !(state.completedEducation || []).some((e) => e.includes('bachelor'))) {
        return { ok: false, reason: 'American Football requires a university degree.' };
      }

      const team = league.teams.find((t) => t.id === teamId);
      if (!team) return { ok: false, reason: 'Unknown team.' };

      if (!sport.positions.includes(position)) return { ok: false, reason: 'Invalid position for this sport.' };

      const athleticism = state.stats?.athleticism ?? state.stats?.health ?? 50;
      const existing = state.sportsCareer;
      const greatness = existing ? existing.greatness : rand(15, 35);
      const acceptChance = 0.2 + (athleticism / 200) + (greatness / 200) - (team.strength / 300);

      if (!chance(clamp(acceptChance, 0.05, 0.7))) {
        return { ok: true, outcome: `${team.name} rejected your tryout request.`, title: 'Tryout Failed', emoji: '❌' };
      }

      const skills = {};
      sport.skills.forEach((s) => { skills[s] = existing?.skills?.[s] ?? rand(20, 40); });
      const salary = Math.round(sport.baseSalaryRange[0] + Math.random() * (sport.baseSalaryRange[1] - sport.baseSalaryRange[0]) * 0.3);
      const contractYears = rand(2, 5);

      set({
        sportsCareer: {
          sport: league.sport,
          leagueId,
          teamId,
          position,
          greatness: existing?.greatness ?? greatness,
          fitness: existing?.fitness ?? clamp(athleticism),
          respect: existing?.respect ?? 50,
          skills,
          contractYears,
          salary,
          seasonsPlayed: existing?.seasonsPlayed ?? 0,
          championships: existing?.championships ?? 0,
          mvpAwards: existing?.mvpAwards ?? 0,
          isDoping: false,
          banYearsLeft: 0,
          injury: null,
          hallOfFame: existing?.hallOfFame ?? false,
          retired: false,
          retiredAge: 0,
          onSchoolTeam: false,
        },
      });
      return { ok: true, outcome: `Signed with ${team.name} as ${position}! ${contractYears}-year contract at $${salary.toLocaleString()}/yr.`, title: 'Signed!', emoji: sport.emoji };
    },

    /**
     * Accept a draft offer (generated during sportsAnnualTick at graduation).
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    acceptDraftOffer: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      const career = state.sportsCareer;
      if (!career || !career.onSchoolTeam) return { ok: false, reason: 'No draft offer available.' };
      if (career.leagueId) return { ok: false, reason: 'Already on a professional team.' };

      const sport = SPORTS_LIST.find((s) => s.id === career.sport);
      if (!sport) return { ok: false, reason: 'Unknown sport.' };

      if (sport.requiresUniversity && !(state.completedEducation || []).some((e) => e.includes('bachelor'))) {
        return { ok: false, reason: 'American Football requires completing university first.' };
      }

      const eligibleLeagues = LEAGUES.filter((l) => l.sport === career.sport);
      if (eligibleLeagues.length === 0) return { ok: false, reason: 'No leagues available.' };

      const league = pick(eligibleLeagues);
      const team = pick(league.teams);
      const salary = Math.round(sport.baseSalaryRange[0] + Math.random() * (sport.baseSalaryRange[1] - sport.baseSalaryRange[0]) * 0.4);
      const contractYears = rand(3, 5);

      set({
        sportsCareer: {
          ...career,
          leagueId: league.id,
          teamId: team.id,
          contractYears,
          salary,
          onSchoolTeam: false,
        },
      });
      return { ok: true, outcome: `Drafted by ${team.name} (${league.label})! ${contractYears}-year deal at $${salary.toLocaleString()}/yr.`, title: 'Drafted!', emoji: '🎉' };
    },

    /**
     * Train a specific sport skill (once per year per skill).
     * @param {string} skillName - Skill name to train
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    trainSkill: (skillName) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      const career = state.sportsCareer;
      if (!career) return { ok: false, reason: 'Not in a sports career.' };
      if (career.retired) return { ok: false, reason: 'You are retired.' };
      if (career.banYearsLeft > 0) return { ok: false, reason: 'You are currently banned.' };

      if (!(skillName in career.skills)) return { ok: false, reason: `Unknown skill: ${skillName}` };

      const gain = rand(3, 10) + (career.isDoping ? rand(2, 5) : 0);
      const injuryRisk = chance(0.08);

      const newSkills = { ...career.skills, [skillName]: clamp(career.skills[skillName] + gain) };
      const avgSkill = Object.values(newSkills).reduce((a, b) => a + b, 0) / Object.values(newSkills).length;
      const newGreatness = clamp(Math.round(avgSkill * 0.7 + career.fitness * 0.3));

      if (injuryRisk) {
        const injury = pick(INJURIES.filter((i) => i.severity === 'minor' || i.severity === 'moderate'));
        set({
          sportsCareer: { ...career, skills: newSkills, greatness: newGreatness, injury },
        });
        return { ok: true, outcome: `Trained ${skillName} (+${gain}) but suffered a ${injury.name} during practice!`, title: 'Training Injury', emoji: '🤕' };
      }

      set({
        sportsCareer: { ...career, skills: newSkills, greatness: newGreatness },
      });
      return { ok: true, outcome: `Trained ${skillName}. Skill improved by ${gain} points.`, title: 'Training Complete', emoji: '💪' };
    },

    /**
     * Request a trade to another team.
     * @param {string} targetTeamId - Target team id
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    requestTrade: (targetTeamId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      const career = state.sportsCareer;
      if (!career || !career.leagueId) return { ok: false, reason: 'Not on a professional team.' };
      if (career.retired) return { ok: false, reason: 'You are retired.' };
      if (career.banYearsLeft > 0) return { ok: false, reason: 'You are currently banned.' };

      const league = LEAGUES.find((l) => l.id === career.leagueId);
      if (!league) return { ok: false, reason: 'League not found.' };

      const target = league.teams.find((t) => t.id === targetTeamId);
      if (!target) return { ok: false, reason: 'Target team not found in your league.' };
      if (target.id === career.teamId) return { ok: false, reason: 'Already on this team.' };

      const acceptChance = 0.2 + (career.greatness / 150) - (target.strength / 200);
      if (!chance(clamp(acceptChance, 0.05, 0.7))) {
        return { ok: true, outcome: `${target.name} declined your trade request.`, title: 'Trade Denied', emoji: '👎' };
      }

      set({
        sportsCareer: { ...career, teamId: target.id },
      });
      return { ok: true, outcome: `Traded to ${target.name}! Your contract carries over.`, title: 'Trade Accepted', emoji: '🔄' };
    },

    /**
     * Use performance-enhancing drugs.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    usePerformanceEnhancer: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, reason: 'Not alive.' };
      const career = state.sportsCareer;
      if (!career || career.retired) return { ok: false, reason: 'Not in an active sports career.' };
      if (career.banYearsLeft > 0) return { ok: false, reason: 'You are currently banned.' };
      if (career.isDoping) return { ok: false, reason: 'Already using performance enhancers.' };

      set({
        sportsCareer: { ...career, isDoping: true },
      });
      return { ok: true, outcome: 'You started using performance enhancers. Training gains boosted, but you risk getting caught.', title: 'Doping Started', emoji: '💊' };
    },

    /**
     * Handle a doping test event.
     * @param {'submit'|'substitute'|'refuse'} choice
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    handleDopingTest: (choice) => {
      const state = get();
      const career = state.sportsCareer;
      if (!career) return { ok: false, reason: 'Not in a sports career.' };

      if (choice === 'submit') {
        if (career.isDoping) {
          const banYears = rand(3, 5);
          set({
            sportsCareer: { ...career, isDoping: false, banYearsLeft: banYears, respect: clamp(career.respect - rand(20, 35)) },
          });
          return { ok: true, outcome: `Tested positive! Banned for ${banYears} years. Respect tanked.`, title: 'Caught Doping', emoji: '🚫' };
        }
        return { ok: true, outcome: 'Passed the doping test. Clean as a whistle.', title: 'Test Passed', emoji: '✅' };
      }

      if (choice === 'substitute') {
        if (chance(0.5)) {
          return { ok: true, outcome: 'Someone else took the test for you. You got away with it.', title: 'Dodged the Test', emoji: '😅' };
        }
        const banYears = rand(3, 5);
        set({
          sportsCareer: { ...career, isDoping: false, banYearsLeft: banYears, respect: clamp(career.respect - rand(25, 40)) },
        });
        return { ok: true, outcome: `Your substitute refused. You were caught and banned for ${banYears} years.`, title: 'Caught!', emoji: '🚫' };
      }

      if (choice === 'refuse') {
        const banYears = 3;
        set({
          sportsCareer: { ...career, isDoping: false, banYearsLeft: banYears, respect: clamp(career.respect - rand(15, 25)) },
        });
        return { ok: true, outcome: `Refused the test. Automatically banned for ${banYears} years.`, title: 'Test Refused', emoji: '🚫' };
      }

      return { ok: false, reason: 'Invalid choice. Use: submit, substitute, or refuse.' };
    },

    /**
     * Handle an injury event.
     * @param {'therapy'|'surgery'|'play_through'} choice
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    handleInjury: (choice) => {
      const state = get();
      const career = state.sportsCareer;
      if (!career || !career.injury) return { ok: false, reason: 'No active injury.' };

      const injury = career.injury;

      if (choice === 'therapy') {
        const healed = chance(0.6);
        if (healed) {
          set({ sportsCareer: { ...career, injury: null } });
          return { ok: true, outcome: `Physical therapy worked! ${injury.name} is healed.`, title: 'Recovered', emoji: '💚' };
        }
        set({ sportsCareer: { ...career, fitness: clamp(career.fitness - rand(2, 5)) } });
        return { ok: true, outcome: `Physical therapy didn't fully heal your ${injury.name}. May need surgery.`, title: 'Therapy Incomplete', emoji: '😐' };
      }

      if (choice === 'surgery') {
        set({
          sportsCareer: { ...career, injury: null, fitness: clamp(career.fitness - rand(3, 8)) },
        });
        return { ok: true, outcome: `Surgery successful. ${injury.name} is fixed but you'll miss ${injury.missedGames} games recovering.`, title: 'Surgery Done', emoji: '🏥' };
      }

      if (choice === 'play_through') {
        const outcomes = [
          { outcome: `Played through the ${injury.name} and finished the game!`, healed: true, fitLoss: 0 },
          { outcome: `Tried to play through but had to stop mid-game. Need immediate care.`, healed: false, fitLoss: rand(5, 10) },
          { outcome: `Pushed through the whole game but the ${injury.name} got worse.`, healed: false, fitLoss: rand(3, 7) },
        ];
        const result = pick(outcomes);
        set({
          sportsCareer: {
            ...career,
            injury: result.healed ? null : career.injury,
            fitness: clamp(career.fitness - result.fitLoss),
            greatness: clamp(career.greatness - (result.healed ? 0 : rand(1, 3))),
          },
        });
        return { ok: true, outcome: result.outcome, title: 'Played Through', emoji: '🏃' };
      }

      return { ok: false, reason: 'Invalid choice. Use: therapy, surgery, or play_through.' };
    },

    /**
     * Handle a match-fixing bribe offer.
     * @param {'accept'|'decline'|'report'} choice
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    handleBribe: (choice) => {
      const state = get();
      const career = state.sportsCareer;
      if (!career) return { ok: false, reason: 'Not in a sports career.' };

      const bribeAmount = rand(50000, 500000);

      if (choice === 'accept') {
        const caught = chance(0.3);
        if (caught) {
          set({
            sportsCareer: { ...career, banYearsLeft: 99, respect: clamp(career.respect - rand(40, 60)) },
          });
          return { ok: true, outcome: `Accepted the $${bribeAmount.toLocaleString()} bribe but got caught. Permanently banned from all leagues.`, title: 'Permanently Banned', emoji: '⛔' };
        }
        set({
          sportsCareer: { ...career, respect: clamp(career.respect - rand(5, 10)) },
          money: Math.round((state.money || 0) + bribeAmount),
        });
        return { ok: true, outcome: `Accepted the $${bribeAmount.toLocaleString()} bribe. Got away with it... for now.`, title: 'Bribe Accepted', emoji: '💵' };
      }

      if (choice === 'decline') {
        return { ok: true, outcome: 'Turned a blind eye to the offer. No consequences.', title: 'Bribe Declined', emoji: '🤐' };
      }

      if (choice === 'report') {
        const beaten = chance(0.25);
        if (beaten) {
          const injury = pick(INJURIES.filter((i) => i.severity === 'minor'));
          set({
            sportsCareer: { ...career, respect: clamp(career.respect + rand(5, 10)), injury },
          });
          return { ok: true, outcome: `Reported to authorities. The mafia roughed you up — ${injury.name}. But your respect grew.`, title: 'Reported (Attacked)', emoji: '🤕' };
        }
        set({
          sportsCareer: { ...career, respect: clamp(career.respect + rand(8, 15)) },
        });
        return { ok: true, outcome: 'Reported the bribe to authorities. Your integrity is respected.', title: 'Reported', emoji: '🛡️' };
      }

      return { ok: false, reason: 'Invalid choice. Use: accept, decline, or report.' };
    },

    /**
     * Voluntarily retire from professional sports.
     * @returns {{ok: boolean, outcome?: string, title?: string, emoji?: string, reason?: string}}
     */
    retireFromSports: () => {
      const state = get();
      const career = state.sportsCareer;
      if (!career) return { ok: false, reason: 'Not in a sports career.' };
      if (career.retired) return { ok: false, reason: 'Already retired.' };

      set({
        sportsCareer: { ...career, retired: true, retiredAge: state.age, leagueId: null, teamId: null, contractYears: 0, salary: 0, onSchoolTeam: false },
      });
      return { ok: true, outcome: `Retired from professional sports after ${career.seasonsPlayed} seasons, ${career.championships} championships, and ${career.mvpAwards} MVP awards.`, title: 'Retired', emoji: '🏖️' };
    },

    /**
     * Annual tick for sports career — called by ageUp.
     * Handles: season sim, contract expiry, injuries, random events, forced retirement, HoF check.
     * @returns {void}
     */
    sportsAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;
      const career = state.sportsCareer;
      if (!career) return;

      // Banned players just tick down ban
      if (career.banYearsLeft > 0) {
        const newBan = career.banYearsLeft - 1;
        set({ sportsCareer: { ...career, banYearsLeft: newBan } });
        return;
      }

      // Retired players: check Hall of Fame eligibility
      if (career.retired) {
        const yearsSinceRetirement = state.age - career.retiredAge;
        if (!career.hallOfFame && yearsSinceRetirement >= 5 && career.greatness >= 80 && career.respect >= 60 && career.championships >= 1) {
          if (chance(0.3)) {
            set({ sportsCareer: { ...career, hallOfFame: true } });
          }
        }
        return;
      }

      // School team: no season sim, just skill growth
      if (career.onSchoolTeam) {
        const sport = SPORTS_LIST.find((s) => s.id === career.sport);
        if (sport) {
          const newSkills = { ...career.skills };
          Object.keys(newSkills).forEach((s) => { newSkills[s] = clamp(newSkills[s] + rand(2, 6)); });
          const avgSkill = Object.values(newSkills).reduce((a, b) => a + b, 0) / Object.values(newSkills).length;
          set({
            sportsCareer: {
              ...career,
              skills: newSkills,
              greatness: clamp(Math.round(avgSkill * 0.7 + career.fitness * 0.3)),
              fitness: clamp(career.fitness + rand(1, 4)),
            },
          });
        }
        return;
      }

      // ── Active pro season ────────────────────────────────────────────────
      const sport = SPORTS_LIST.find((s) => s.id === career.sport);
      if (!sport) return;

      let updated = { ...career };
      let moneyDelta = updated.salary;

      // Forced retirement check
      if (state.age >= sport.retirementAge) {
        set({
          sportsCareer: { ...updated, retired: true, retiredAge: state.age, leagueId: null, teamId: null, contractYears: 0, salary: 0 },
          money: Math.round((state.money || 0) + moneyDelta),
        });
        return;
      }

      // Contract countdown
      updated.contractYears = Math.max(0, updated.contractYears - 1);
      updated.seasonsPlayed += 1;

      // Fitness drift
      const agePenalty = state.age > 32 ? rand(1, 3) : 0;
      updated.fitness = clamp(updated.fitness - agePenalty + rand(-1, 2));

      // Doping greatness boost
      if (updated.isDoping) {
        updated.greatness = clamp(updated.greatness + rand(2, 5));
      }

      // Random injury during season (if not already injured)
      if (!updated.injury && chance(0.12)) {
        updated.injury = pick(INJURIES);
      }

      // If injured, lose some greatness
      if (updated.injury) {
        updated.greatness = clamp(updated.greatness - rand(1, 4));
        updated.fitness = clamp(updated.fitness - rand(1, 3));
      }

      // Championship check
      const league = LEAGUES.find((l) => l.id === updated.leagueId);
      const team = league?.teams.find((t) => t.id === updated.teamId);
      if (team) {
        const champChance = (team.strength / 200) + (updated.greatness / 300) + (updated.fitness / 400);
        if (chance(clamp(champChance, 0.02, 0.35))) {
          updated.championships += 1;
        }
      }

      // MVP check (90%+ greatness)
      if (updated.greatness >= 90 && chance(0.25)) {
        updated.mvpAwards += 1;
      }

      // Doping test random event
      if (updated.isDoping && chance(0.15)) {
        // Auto-caught scenario (player can handle via handleDopingTest in UI)
        // Just flag it — UI layer triggers the event
      }

      // Respect drift
      if (updated.isDoping) {
        updated.respect = clamp(updated.respect - rand(0, 2));
      } else {
        updated.respect = clamp(updated.respect + rand(0, 2));
      }

      // Contract expired — auto-renew or free agency
      if (updated.contractYears <= 0 && updated.leagueId) {
        if (updated.greatness >= 50 && chance(0.75)) {
          const newYears = rand(2, 4);
          const raisePercent = rand(5, 25);
          updated.contractYears = newYears;
          updated.salary = Math.round(updated.salary * (1 + raisePercent / 100));
        } else {
          // Released — can tryout again
          updated.leagueId = null;
          updated.teamId = null;
          updated.salary = 0;
        }
      }

      // Recalculate greatness from skills
      const avgSkill = Object.values(updated.skills).reduce((a, b) => a + b, 0) / Object.values(updated.skills).length;
      updated.greatness = clamp(Math.round(avgSkill * 0.7 + updated.fitness * 0.3));

      set({
        sportsCareer: updated,
        money: Math.round((state.money || 0) + moneyDelta),
      });
    },
  };
}
