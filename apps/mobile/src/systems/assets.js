/**
 * @file assets.js — Assets + Economy system for Another Life
 * @description Full economic simulation: houses, cars, businesses, investments,
 * insurance, loans, debt, and bankruptcy. Exports a zustand slice factory
 * (createAssetsSlice) plus static data tables.
 *
 * Usage: merge into the root store via `...createAssetsSlice(set, get)`
 *
 * @author Another Life
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(val, min = 0, max = Infinity) {
  return Math.max(min, Math.min(max, val));
}

function rand(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

function randFloat(a, b) {
  return a + Math.random() * (b - a);
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function normalRandom(mean, stddev) {
  const u1 = Math.random();
  const u2 = Math.random();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return mean + z * stddev;
}

// ─── Data Tables ─────────────────────────────────────────────────────────────

export const HOUSES = [
  { id: 'trailer', name: 'Trailer', emoji: '🏚️', priceMin: 15000, priceMax: 40000, monthlyMin: 200, monthlyMax: 400, appreciationMin: 0.00, appreciationMax: 0.01 },
  { id: 'tiny_house', name: 'Tiny House', emoji: '🛖', priceMin: 40000, priceMax: 80000, monthlyMin: 300, monthlyMax: 500, appreciationMin: 0.01, appreciationMax: 0.02 },
  { id: 'apartment', name: 'Apartment', emoji: '🏢', priceMin: 60000, priceMax: 150000, monthlyMin: 400, monthlyMax: 800, appreciationMin: 0.01, appreciationMax: 0.03 },
  { id: 'bungalow', name: 'Bungalow', emoji: '🏡', priceMin: 100000, priceMax: 250000, monthlyMin: 500, monthlyMax: 1200, appreciationMin: 0.02, appreciationMax: 0.04 },
  { id: 'duplex', name: 'Duplex', emoji: '🏘️', priceMin: 150000, priceMax: 350000, monthlyMin: 600, monthlyMax: 1500, appreciationMin: 0.02, appreciationMax: 0.04 },
  { id: 'condo', name: 'Condo', emoji: '🏙️', priceMin: 120000, priceMax: 400000, monthlyMin: 700, monthlyMax: 1800, appreciationMin: 0.02, appreciationMax: 0.05 },
  { id: 'townhouse', name: 'Townhouse', emoji: '🏠', priceMin: 200000, priceMax: 500000, monthlyMin: 800, monthlyMax: 2000, appreciationMin: 0.03, appreciationMax: 0.05 },
  { id: 'craftsman', name: 'Craftsman', emoji: '🪵', priceMin: 300000, priceMax: 700000, monthlyMin: 1000, monthlyMax: 2500, appreciationMin: 0.03, appreciationMax: 0.05 },
  { id: 'victorian', name: 'Victorian', emoji: '🏰', priceMin: 400000, priceMax: 900000, monthlyMin: 1200, monthlyMax: 3000, appreciationMin: 0.03, appreciationMax: 0.06 },
  { id: 'manor', name: 'Manor', emoji: '🏛️', priceMin: 800000, priceMax: 2000000, monthlyMin: 2000, monthlyMax: 5000, appreciationMin: 0.03, appreciationMax: 0.06 },
  { id: 'mansion', name: 'Mansion', emoji: '💎', priceMin: 2000000, priceMax: 8000000, monthlyMin: 5000, monthlyMax: 15000, appreciationMin: 0.02, appreciationMax: 0.05 },
  { id: 'ranch_acreage', name: 'Ranch / Acreage', emoji: '🌾', priceMin: 1000000, priceMax: 10000000, monthlyMin: 3000, monthlyMax: 10000, appreciationMin: 0.02, appreciationMax: 0.05 },
  { id: 'castle', name: 'Castle', emoji: '🏰', priceMin: 5000000, priceMax: 25000000, monthlyMin: 10000, monthlyMax: 40000, appreciationMin: 0.01, appreciationMax: 0.04 },
];

export const CARS = [
  { id: 'beater_civic', name: "Honda Civic '04", emoji: '🚗', tier: 'beater', price: 3000, depreciationRate: 0.08 },
  { id: 'beater_corolla', name: "Toyota Corolla '99", emoji: '🚗', tier: 'beater', price: 2500, depreciationRate: 0.06 },
  { id: 'beater_focus', name: "Ford Focus '08", emoji: '🚗', tier: 'beater', price: 4500, depreciationRate: 0.10 },
  { id: 'economy_civic', name: 'Honda Civic', emoji: '🚙', tier: 'economy', price: 24000, depreciationRate: 0.12 },
  { id: 'economy_camry', name: 'Toyota Camry', emoji: '🚙', tier: 'economy', price: 28000, depreciationRate: 0.11 },
  { id: 'economy_elantra', name: 'Hyundai Elantra', emoji: '🚙', tier: 'economy', price: 22000, depreciationRate: 0.13 },
  { id: 'mid_bmw3', name: 'BMW 3-Series', emoji: '🚘', tier: 'mid', price: 45000, depreciationRate: 0.15 },
  { id: 'mid_audi_a4', name: 'Audi A4', emoji: '🚘', tier: 'mid', price: 42000, depreciationRate: 0.14 },
  { id: 'mid_tesla3', name: 'Tesla Model 3', emoji: '⚡', tier: 'mid', price: 48000, depreciationRate: 0.12 },
  { id: 'luxury_sclass', name: 'Mercedes S-Class', emoji: '🖤', tier: 'luxury', price: 95000, depreciationRate: 0.18 },
  { id: 'luxury_bmw7', name: 'BMW 7-Series', emoji: '🖤', tier: 'luxury', price: 105000, depreciationRate: 0.17 },
  { id: 'sports_911', name: 'Porsche 911', emoji: '🏎️', tier: 'sports', price: 130000, depreciationRate: 0.10 },
  { id: 'sports_corvette', name: 'Corvette C8', emoji: '🏎️', tier: 'sports', price: 85000, depreciationRate: 0.12 },
  { id: 'exotic_bugatti', name: 'Bugatti Chiron', emoji: '💨', tier: 'exotic', price: 2900000, depreciationRate: 0.05 },
  { id: 'exotic_lambo', name: 'Lamborghini Aventador', emoji: '💨', tier: 'exotic', price: 500000, depreciationRate: 0.08 },
  { id: 'exotic_mclaren', name: 'McLaren P1', emoji: '💨', tier: 'exotic', price: 1200000, depreciationRate: 0.06 },
  { id: 'classic_mustang', name: "'67 Mustang", emoji: '🏁', tier: 'classic', price: 85000, depreciationRate: -0.05 },
  { id: 'classic_camaro', name: "'69 Camaro", emoji: '🏁', tier: 'classic', price: 72000, depreciationRate: -0.04 },
];

export const BUSINESSES = [
  { id: 'food_truck', name: 'Food Truck', emoji: '🚚', startupMin: 50000, startupMax: 150000, employeeMin: 1, employeeMax: 3, revenueMin: 40000, revenueMax: 120000, risk: 0.3 },
  { id: 'restaurant', name: 'Restaurant', emoji: '🍽️', startupMin: 200000, startupMax: 500000, employeeMin: 5, employeeMax: 20, revenueMin: 100000, revenueMax: 400000, risk: 0.4 },
  { id: 'retail_store', name: 'Retail Store', emoji: '🛍️', startupMin: 100000, startupMax: 300000, employeeMin: 3, employeeMax: 10, revenueMin: 80000, revenueMax: 250000, risk: 0.35 },
  { id: 'tech_startup', name: 'Tech Startup', emoji: '💻', startupMin: 500000, startupMax: 2000000, employeeMin: 5, employeeMax: 50, revenueMin: 0, revenueMax: 2000000, risk: 0.6 },
  { id: 'real_estate_agency', name: 'Real Estate Agency', emoji: '🏢', startupMin: 200000, startupMax: 500000, employeeMin: 3, employeeMax: 15, revenueMin: 150000, revenueMax: 600000, risk: 0.3 },
  { id: 'nightclub', name: 'Nightclub', emoji: '🪩', startupMin: 300000, startupMax: 800000, employeeMin: 10, employeeMax: 30, revenueMin: 200000, revenueMax: 800000, risk: 0.5 },
  { id: 'laundromat', name: 'Laundromat', emoji: '🧺', startupMin: 80000, startupMax: 200000, employeeMin: 1, employeeMax: 3, revenueMin: 60000, revenueMax: 150000, risk: 0.15 },
  { id: 'gym', name: 'Gym', emoji: '🏋️', startupMin: 150000, startupMax: 400000, employeeMin: 5, employeeMax: 15, revenueMin: 100000, revenueMax: 350000, risk: 0.25 },
  { id: 'bakery', name: 'Bakery', emoji: '🧁', startupMin: 60000, startupMax: 180000, employeeMin: 2, employeeMax: 8, revenueMin: 50000, revenueMax: 200000, risk: 0.2 },
  { id: 'consulting', name: 'Consulting Firm', emoji: '📊', startupMin: 100000, startupMax: 400000, employeeMin: 2, employeeMax: 20, revenueMin: 120000, revenueMax: 500000, risk: 0.3 },
];

export const INVESTMENT_VEHICLES = [
  { id: 'bonds', name: 'Government Bonds', emoji: '📜', volatility: 0.02, avgReturn: 0.04, minBuy: 1000 },
  { id: 'index_fund', name: 'Index Fund (S&P 500)', emoji: '📈', volatility: 0.08, avgReturn: 0.08, minBuy: 500 },
  { id: 'stocks', name: 'Individual Stocks', emoji: '📊', volatility: 0.18, avgReturn: 0.10, minBuy: 100 },
  { id: 'crypto', name: 'Cryptocurrency', emoji: '₿', volatility: 0.45, avgReturn: 0.15, minBuy: 50 },
  { id: 'gold', name: 'Gold', emoji: '🥇', volatility: 0.04, avgReturn: 0.05, minBuy: 1000 },
  { id: 'real_estate_fund', name: 'Real Estate Fund (REIT)', emoji: '🏗️', volatility: 0.10, avgReturn: 0.09, minBuy: 5000 },
];

export const INSURANCE_TYPES = [
  { id: 'car', name: 'Auto Insurance', emoji: '🚗', monthlyMin: 80, monthlyMax: 200 },
  { id: 'house', name: 'Homeowners Insurance', emoji: '🏠', monthlyMin: 100, monthlyMax: 300 },
  { id: 'life', name: 'Life Insurance', emoji: '💀', monthlyMin: 50, monthlyMax: 150 },
  { id: 'health', name: 'Health Insurance', emoji: '🏥', monthlyMin: 200, monthlyMax: 500 },
];

// ─── Slice Factory ───────────────────────────────────────────────────────────

export function createAssetsSlice(set, get) {
  return {
    // ─── Assets State ────────────────────────────────────────────────────────
    housesOwned: [],
    carsOwned: [],
    businessesOwned: [],
    investments: [],
    insurances: {},
    debts: [],
    totalDebt: 0,
    netWorth: 0,
    bankruptcyHistory: [],
    lastAssetTickAge: -1,

    // ─── Actions ─────────────────────────────────────────────────────────────

    buyHouse: (id) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Buy House', emoji: '🏠' };
      const house = HOUSES.find((h) => h.id === id);
      if (!house) return { ok: false, outcome: 'House not found.', title: 'Buy House', emoji: '🏠' };
      const price = rand(house.priceMin, house.priceMax);
      if (state.money < price) return { ok: false, outcome: `Cannot afford $${price.toLocaleString()}.`, title: 'Buy House', emoji: '🏠' };
      const instance = {
        instanceId: uid(),
        id: house.id,
        name: house.name,
        emoji: house.emoji,
        purchasePrice: price,
        currentValue: price,
        monthlyExpense: rand(house.monthlyMin, house.monthlyMax),
        appreciationMin: house.appreciationMin,
        appreciationMax: house.appreciationMax,
        condition: rand(70, 100),
        yearBought: state.age,
      };
      set({
        money: Math.round(state.money - price),
        housesOwned: [...state.housesOwned, instance],
      });
      return { ok: true, outcome: `Bought a ${house.name} for $${price.toLocaleString()}!`, title: 'House Purchased', emoji: house.emoji };
    },

    sellHouse: (houseInstanceId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Sell House', emoji: '🏠' };
      const idx = state.housesOwned.findIndex((h) => h.instanceId === houseInstanceId);
      if (idx === -1) return { ok: false, outcome: 'House not found.', title: 'Sell House', emoji: '🏠' };
      const house = state.housesOwned[idx];
      const salePrice = Math.round(house.currentValue * (house.condition / 100));
      const remaining = [...state.housesOwned];
      remaining.splice(idx, 1);
      set({
        money: Math.round(state.money + salePrice),
        housesOwned: remaining,
      });
      return { ok: true, outcome: `Sold ${house.name} for $${salePrice.toLocaleString()}.`, title: 'House Sold', emoji: '💰' };
    },

    buyCar: (id) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Buy Car', emoji: '🚗' };
      const car = CARS.find((c) => c.id === id);
      if (!car) return { ok: false, outcome: 'Car not found.', title: 'Buy Car', emoji: '🚗' };
      if (state.money < car.price) return { ok: false, outcome: `Cannot afford $${car.price.toLocaleString()}.`, title: 'Buy Car', emoji: '🚗' };
      const instance = {
        instanceId: uid(),
        id: car.id,
        name: car.name,
        emoji: car.emoji,
        purchasePrice: car.price,
        currentValue: car.price,
        depreciationRate: car.depreciationRate,
        condition: rand(85, 100),
        yearBought: state.age,
      };
      set({
        money: Math.round(state.money - car.price),
        carsOwned: [...state.carsOwned, instance],
      });
      return { ok: true, outcome: `Bought a ${car.name} for $${car.price.toLocaleString()}!`, title: 'Car Purchased', emoji: car.emoji };
    },

    sellCar: (carInstanceId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Sell Car', emoji: '🚗' };
      const idx = state.carsOwned.findIndex((c) => c.instanceId === carInstanceId);
      if (idx === -1) return { ok: false, outcome: 'Car not found.', title: 'Sell Car', emoji: '🚗' };
      const car = state.carsOwned[idx];
      const salePrice = Math.round(car.currentValue * (car.condition / 100));
      const remaining = [...state.carsOwned];
      remaining.splice(idx, 1);
      set({
        money: Math.round(state.money + salePrice),
        carsOwned: remaining,
      });
      return { ok: true, outcome: `Sold ${car.name} for $${salePrice.toLocaleString()}.`, title: 'Car Sold', emoji: '💰' };
    },

    openBusiness: (typeId, name, capital) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Open Business', emoji: '🏢' };
      const biz = BUSINESSES.find((b) => b.id === typeId);
      if (!biz) return { ok: false, outcome: 'Business type not found.', title: 'Open Business', emoji: '🏢' };
      if (state.money < capital) return { ok: false, outcome: `Cannot afford $${capital.toLocaleString()} capital.`, title: 'Open Business', emoji: '🏢' };
      if (capital < biz.startupMin) return { ok: false, outcome: `Minimum startup capital is $${biz.startupMin.toLocaleString()}.`, title: 'Open Business', emoji: '🏢' };
      const instance = {
        instanceId: uid(),
        typeId: biz.id,
        name: name || biz.name,
        emoji: biz.emoji,
        capital,
        currentValue: capital,
        employees: rand(biz.employeeMin, biz.employeeMax),
        revenueMin: biz.revenueMin,
        revenueMax: biz.revenueMax,
        risk: biz.risk,
        yearOpened: state.age,
        profitHistory: [],
      };
      set({
        money: Math.round(state.money - capital),
        businessesOwned: [...state.businessesOwned, instance],
      });
      return { ok: true, outcome: `Opened "${instance.name}" ${biz.emoji} with $${capital.toLocaleString()} capital!`, title: 'Business Opened', emoji: biz.emoji };
    },

    closeBusiness: (businessInstanceId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Close Business', emoji: '🏢' };
      const idx = state.businessesOwned.findIndex((b) => b.instanceId === businessInstanceId);
      if (idx === -1) return { ok: false, outcome: 'Business not found.', title: 'Close Business', emoji: '🏢' };
      const biz = state.businessesOwned[idx];
      const salePrice = Math.round(biz.currentValue * randFloat(0.5, 0.9));
      const remaining = [...state.businessesOwned];
      remaining.splice(idx, 1);
      set({
        money: Math.round(state.money + salePrice),
        businessesOwned: remaining,
      });
      return { ok: true, outcome: `Closed "${biz.name}" and recovered $${salePrice.toLocaleString()}.`, title: 'Business Closed', emoji: '🔒' };
    },

    invest: (vehicleId, amount) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Invest', emoji: '📈' };
      const vehicle = INVESTMENT_VEHICLES.find((v) => v.id === vehicleId);
      if (!vehicle) return { ok: false, outcome: 'Investment vehicle not found.', title: 'Invest', emoji: '📈' };
      if (amount < vehicle.minBuy) return { ok: false, outcome: `Minimum investment is $${vehicle.minBuy.toLocaleString()}.`, title: 'Invest', emoji: '📈' };
      if (state.money < amount) return { ok: false, outcome: `Cannot afford $${amount.toLocaleString()}.`, title: 'Invest', emoji: '📈' };
      const instance = {
        instanceId: uid(),
        vehicleId: vehicle.id,
        name: vehicle.name,
        emoji: vehicle.emoji,
        principal: amount,
        currentValue: amount,
        avgReturn: vehicle.avgReturn,
        volatility: vehicle.volatility,
        yearBought: state.age,
      };
      set({
        money: Math.round(state.money - amount),
        investments: [...state.investments, instance],
      });
      return { ok: true, outcome: `Invested $${amount.toLocaleString()} in ${vehicle.name}.`, title: 'Investment Made', emoji: vehicle.emoji };
    },

    withdrawInvestment: (investmentInstanceId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Withdraw', emoji: '📉' };
      const idx = state.investments.findIndex((i) => i.instanceId === investmentInstanceId);
      if (idx === -1) return { ok: false, outcome: 'Investment not found.', title: 'Withdraw', emoji: '📉' };
      const inv = state.investments[idx];
      const remaining = [...state.investments];
      remaining.splice(idx, 1);
      set({
        money: Math.round(state.money + inv.currentValue),
        investments: remaining,
      });
      const gain = inv.currentValue - inv.principal;
      const gainStr = gain >= 0 ? `+$${gain.toLocaleString()}` : `-$${Math.abs(gain).toLocaleString()}`;
      return { ok: true, outcome: `Withdrew $${inv.currentValue.toLocaleString()} from ${inv.name} (${gainStr}).`, title: 'Investment Withdrawn', emoji: '💵' };
    },

    takeLoan: (amount, termYears) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Take Loan', emoji: '🏦' };
      const hasBankruptcy = state.bankruptcyHistory.some((b) => state.age - b.year < 7);
      if (hasBankruptcy) return { ok: false, outcome: 'Cannot take loans within 7 years of bankruptcy.', title: 'Take Loan', emoji: '🏦' };
      const smarts = state.stats ? state.stats.smarts : 50;
      const baseRate = 0.12 - (smarts / 100) * 0.07;
      const rate = clamp(baseRate + randFloat(-0.01, 0.01), 0.03, 0.25);
      const debt = {
        instanceId: uid(),
        principal: amount,
        remaining: amount,
        rate,
        termYears,
        yearTaken: state.age,
        annualPayment: Math.round((amount * rate) / (1 - Math.pow(1 + rate, -termYears))),
      };
      set({
        money: Math.round(state.money + amount),
        debts: [...state.debts, debt],
        totalDebt: state.totalDebt + amount,
      });
      return { ok: true, outcome: `Took a $${amount.toLocaleString()} loan at ${(rate * 100).toFixed(1)}% over ${termYears} years.`, title: 'Loan Taken', emoji: '🏦' };
    },

    payDebt: (debtId, amount) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Pay Debt', emoji: '💳' };
      const idx = state.debts.findIndex((d) => d.instanceId === debtId);
      if (idx === -1) return { ok: false, outcome: 'Debt not found.', title: 'Pay Debt', emoji: '💳' };
      const payment = Math.min(amount, state.debts[idx].remaining, state.money);
      if (payment <= 0) return { ok: false, outcome: 'Cannot afford any payment.', title: 'Pay Debt', emoji: '💳' };
      const updatedDebts = [...state.debts];
      updatedDebts[idx] = { ...updatedDebts[idx], remaining: updatedDebts[idx].remaining - payment };
      const finalDebts = updatedDebts.filter((d) => d.remaining > 0);
      const newTotalDebt = finalDebts.reduce((sum, d) => sum + d.remaining, 0);
      set({
        money: Math.round(state.money - payment),
        debts: finalDebts,
        totalDebt: newTotalDebt,
      });
      return { ok: true, outcome: `Paid $${payment.toLocaleString()} toward debt.`, title: 'Debt Payment', emoji: '✅' };
    },

    buyInsurance: (typeId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Buy Insurance', emoji: '🛡️' };
      const ins = INSURANCE_TYPES.find((i) => i.id === typeId);
      if (!ins) return { ok: false, outcome: 'Insurance type not found.', title: 'Buy Insurance', emoji: '🛡️' };
      if (state.insurances[typeId]) return { ok: false, outcome: `Already have ${ins.name}.`, title: 'Buy Insurance', emoji: '🛡️' };
      const monthly = rand(ins.monthlyMin, ins.monthlyMax);
      set({
        insurances: { ...state.insurances, [typeId]: { name: ins.name, emoji: ins.emoji, monthly } },
      });
      return { ok: true, outcome: `Purchased ${ins.name} at $${monthly}/mo.`, title: 'Insurance Purchased', emoji: ins.emoji };
    },

    cancelInsurance: (typeId) => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Cancel Insurance', emoji: '🛡️' };
      if (!state.insurances[typeId]) return { ok: false, outcome: 'No such policy active.', title: 'Cancel Insurance', emoji: '🛡️' };
      const name = state.insurances[typeId].name;
      const updated = { ...state.insurances };
      delete updated[typeId];
      set({ insurances: updated });
      return { ok: true, outcome: `Cancelled ${name}.`, title: 'Insurance Cancelled', emoji: '❌' };
    },

    declareBankruptcy: () => {
      const state = get();
      if (!state.isAlive) return { ok: false, outcome: 'Not alive.', title: 'Bankruptcy', emoji: '💸' };
      set({
        housesOwned: [],
        carsOwned: [],
        businessesOwned: [],
        investments: [],
        debts: [],
        totalDebt: 0,
        money: 500,
        bankruptcyHistory: [...state.bankruptcyHistory, { year: state.age }],
      });
      return { ok: true, outcome: 'Declared bankruptcy. All assets liquidated, debts wiped. 7-year credit flag applied.', title: 'Bankruptcy Declared', emoji: '💸' };
    },

    assetsAnnualTick: () => {
      const state = get();
      if (!state.isAlive) return;
      if (state.lastAssetTickAge >= state.age) return;

      let moneyDelta = 0;

      // ── Houses appreciate ────────────────────────────────────────────────
      const newHouses = state.housesOwned.map((h) => {
        const rate = randFloat(h.appreciationMin, h.appreciationMax);
        const newValue = Math.round(h.currentValue * (1 + rate));
        const newCondition = clamp(h.condition - rand(1, 4), 0, 100);
        moneyDelta -= h.monthlyExpense * 12;
        return { ...h, currentValue: newValue, condition: newCondition };
      });

      // ── Cars depreciate ──────────────────────────────────────────────────
      const newCars = state.carsOwned.map((c) => {
        const newValue = Math.round(c.currentValue * (1 - c.depreciationRate));
        const newCondition = clamp(c.condition - rand(3, 8), 0, 100);
        return { ...c, currentValue: Math.max(0, newValue), condition: newCondition };
      });

      // ── Investments fluctuate (Box-Muller via normalRandom) ──────────────
      const newInvestments = state.investments.map((inv) => {
        const yearReturn = normalRandom(inv.avgReturn, inv.volatility);
        const newValue = Math.max(1, Math.round(inv.currentValue * (1 + yearReturn)));
        return { ...inv, currentValue: newValue };
      });

      // ── Businesses profit/loss ───────────────────────────────────────────
      const newBusinesses = state.businessesOwned.map((biz) => {
        const revenue = rand(biz.revenueMin, biz.revenueMax);
        const costs = Math.round(biz.employees * rand(30000, 50000));
        const profit = revenue - costs;
        const lossRoll = Math.random() < biz.risk ? -Math.round(biz.currentValue * randFloat(0.05, 0.2)) : 0;
        const netProfit = profit + lossRoll;
        moneyDelta += netProfit;
        const newValue = Math.max(0, Math.round(biz.currentValue + netProfit * 0.3));
        return { ...biz, currentValue: newValue, profitHistory: [...biz.profitHistory, netProfit] };
      });

      // ── Insurance premiums ───────────────────────────────────────────────
      for (const key of Object.keys(state.insurances)) {
        if (state.insurances[key]) {
          moneyDelta -= state.insurances[key].monthly * 12;
        }
      }

      // ── Loan payments ────────────────────────────────────────────────────
      let newDebts = state.debts.map((d) => {
        const interest = Math.round(d.remaining * d.rate);
        const principalPayment = Math.max(0, d.annualPayment - interest);
        const unpaidInterest = Math.max(0, interest - d.annualPayment);
        moneyDelta -= d.annualPayment;
        const newRemaining = Math.max(0, d.remaining + unpaidInterest - principalPayment);
        return { ...d, remaining: newRemaining };
      });
      newDebts = newDebts.filter((d) => d.remaining > 0);
      const newTotalDebt = newDebts.reduce((sum, d) => sum + d.remaining, 0);

      // ── Recompute net worth ──────────────────────────────────────────────
      const housesValue = newHouses.reduce((s, h) => s + h.currentValue, 0);
      const carsValue = newCars.reduce((s, c) => s + c.currentValue, 0);
      const investValue = newInvestments.reduce((s, i) => s + i.currentValue, 0);
      const bizValue = newBusinesses.reduce((s, b) => s + b.currentValue, 0);
      const newMoney = Math.round(state.money + moneyDelta);
      const newNetWorth = newMoney + housesValue + carsValue + investValue + bizValue - newTotalDebt;

      set({
        money: newMoney,
        housesOwned: newHouses,
        carsOwned: newCars,
        investments: newInvestments,
        businessesOwned: newBusinesses,
        debts: newDebts,
        totalDebt: newTotalDebt,
        netWorth: newNetWorth,
        lastAssetTickAge: state.age,
      });
    },
  };
}
