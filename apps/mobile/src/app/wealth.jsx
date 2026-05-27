import { useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import {
  HOUSES,
  CARS,
  BUSINESSES,
  INVESTMENT_VEHICLES,
  INSURANCE_TYPES,
} from "../systems/assets";
import { ArrowLeft, Home, Car, Building2, TrendingUp } from "lucide-react-native";

const EMERALD = "#10B981";
const INVEST_AMOUNTS = [1000, 5000, 10000, 50000];

function fmt(n) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}K`;
  return `$${n.toLocaleString()}`;
}

function Pill({ label, onPress, color = EMERALD }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: color,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 50,
        minHeight: 40,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 13, fontWeight: "600" }}>{label}</Text>
    </Pressable>
  );
}

function SellPill({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#F3F4F6",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 50,
      }}
    >
      <Text style={{ color: "#EF4444", fontSize: 12, fontWeight: "600" }}>Sell</Text>
    </Pressable>
  );
}

export default function AssetsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [investPicker, setInvestPicker] = useState(null);

  const money = useGameStore((s) => s.money);
  const netWorth = useGameStore((s) => s.netWorth);
  const housesOwned = useGameStore((s) => s.housesOwned);
  const carsOwned = useGameStore((s) => s.carsOwned);
  const businessesOwned = useGameStore((s) => s.businessesOwned);
  const investments = useGameStore((s) => s.investments);
  const insurances = useGameStore((s) => s.insurances);
  const debts = useGameStore((s) => s.debts);
  const totalDebt = useGameStore((s) => s.totalDebt);

  const buyHouse = useGameStore((s) => s.buyHouse);
  const sellHouse = useGameStore((s) => s.sellHouse);
  const buyCar = useGameStore((s) => s.buyCar);
  const sellCar = useGameStore((s) => s.sellCar);
  const openBusiness = useGameStore((s) => s.openBusiness);
  const closeBusiness = useGameStore((s) => s.closeBusiness);
  const invest = useGameStore((s) => s.invest);
  const withdrawInvestment = useGameStore((s) => s.withdrawInvestment);
  const buyInsurance = useGameStore((s) => s.buyInsurance);
  const cancelInsurance = useGameStore((s) => s.cancelInsurance);
  const payDebt = useGameStore((s) => s.payDebt);
  const declareBankruptcy = useGameStore((s) => s.declareBankruptcy);

  const showResult = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? "Success" : "Failed"), result.outcome || "");
  };

  const confirmBuyHouse = (house) => {
    const avg = Math.round((house.priceMin + house.priceMax) / 2);
    Alert.alert(
      `Buy ${house.name}?`,
      `Price range: ${fmt(house.priceMin)} – ${fmt(house.priceMax)}\nAvg: ${fmt(avg)}`,
      [{ text: "Cancel" }, { text: "Buy", onPress: () => showResult(buyHouse(house.id)) }]
    );
  };

  const confirmBuyCar = (car) => {
    Alert.alert(
      `Buy ${car.name}?`,
      `Price: ${fmt(car.price)}`,
      [{ text: "Cancel" }, { text: "Buy", onPress: () => showResult(buyCar(car.id)) }]
    );
  };

  const confirmOpenBusiness = (biz) => {
    const capital = Math.round((biz.startupMin + biz.startupMax) / 2);
    Alert.alert(
      `Open ${biz.name}?`,
      `Startup: ${fmt(capital)}\nRisk: ${Math.round(biz.risk * 100)}%`,
      [{ text: "Cancel" }, { text: "Open", onPress: () => showResult(openBusiness(biz.id, biz.name, capital)) }]
    );
  };

  const doInvest = (vehicleId, amount) => {
    setInvestPicker(null);
    showResult(invest(vehicleId, amount));
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}>
      {/* Header */}
      <View style={{ backgroundColor: EMERALD, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14 }}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2.5} />
        </Pressable>
        <Text style={{ flex: 1, textAlign: "center", color: "#FFFFFF", fontSize: 18, fontWeight: "800" }}>Wealth</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32 }}>
        {/* Net Worth */}
        <View style={{ alignItems: "center", marginBottom: 24 }}>
          <Text style={{ color: "#64748B", fontSize: 13, fontWeight: "600", marginBottom: 4 }}>Net Worth</Text>
          <Text style={{ color: netWorth >= 0 ? EMERALD : "#EF4444", fontSize: 36, fontWeight: "900" }}>
            {netWorth >= 0 ? "" : "-"}${Math.abs(netWorth).toLocaleString()}
          </Text>
        </View>

        {/* Owned Assets */}
        {housesOwned.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <Home size={16} color={EMERALD} />
              <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A" }}>Houses</Text>
            </View>
            {housesOwned.map((h) => (
              <View key={h.instanceId} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: "600", color: "#0F172A" }}>{h.name}</Text>
                  <Text style={{ fontSize: 12, color: "#64748B" }}>${h.currentValue.toLocaleString()}</Text>
                </View>
                <SellPill onPress={() => Alert.alert(`Sell ${h.name}?`, `~$${Math.round(h.currentValue * (h.condition / 100)).toLocaleString()}`, [{ text: "Cancel" }, { text: "Sell", onPress: () => showResult(sellHouse(h.instanceId)) }])} />
              </View>
            ))}
          </View>
        )}

        {carsOwned.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <Car size={16} color={EMERALD} />
              <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A" }}>Cars</Text>
            </View>
            {carsOwned.map((c) => (
              <View key={c.instanceId} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: "600", color: "#0F172A" }}>{c.name}</Text>
                  <Text style={{ fontSize: 12, color: "#64748B" }}>${c.currentValue.toLocaleString()}</Text>
                </View>
                <SellPill onPress={() => Alert.alert(`Sell ${c.name}?`, `~$${Math.round(c.currentValue * (c.condition / 100)).toLocaleString()}`, [{ text: "Cancel" }, { text: "Sell", onPress: () => showResult(sellCar(c.instanceId)) }])} />
              </View>
            ))}
          </View>
        )}

        {businessesOwned.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <Building2 size={16} color={EMERALD} />
              <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A" }}>Businesses</Text>
            </View>
            {businessesOwned.map((b) => (
              <View key={b.instanceId} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: "600", color: "#0F172A" }}>{b.name}</Text>
                  <Text style={{ fontSize: 12, color: "#64748B" }}>${b.currentValue.toLocaleString()}</Text>
                </View>
                <SellPill onPress={() => Alert.alert(`Close "${b.name}"?`, "Partial value recovered.", [{ text: "Cancel" }, { text: "Close", style: "destructive", onPress: () => showResult(closeBusiness(b.instanceId)) }])} />
              </View>
            ))}
          </View>
        )}

        {investments.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <TrendingUp size={16} color={EMERALD} />
              <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A" }}>Investments</Text>
            </View>
            {investments.map((inv) => {
              const gain = inv.currentValue - inv.principal;
              return (
                <View key={inv.instanceId} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: "600", color: "#0F172A" }}>{inv.name}</Text>
                    <Text style={{ fontSize: 12, color: gain >= 0 ? EMERALD : "#EF4444" }}>
                      ${inv.currentValue.toLocaleString()} ({gain >= 0 ? "+" : ""}{gain.toLocaleString()})
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => Alert.alert(`Withdraw from ${inv.name}?`, `Value: $${inv.currentValue.toLocaleString()}`, [{ text: "Cancel" }, { text: "Withdraw", onPress: () => showResult(withdrawInvestment(inv.instanceId)) }])}
                    style={{ backgroundColor: "#F3F4F6", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50 }}
                  >
                    <Text style={{ color: "#F59E0B", fontSize: 12, fontWeight: "600" }}>Withdraw</Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        )}

        {/* Buy Section */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A", marginBottom: 10 }}>Actions</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <Pill label="Buy House" onPress={() => { const h = HOUSES[Math.floor(Math.random() * HOUSES.length)]; confirmBuyHouse(h); }} />
            <Pill label="Buy Car" onPress={() => { const c = CARS[Math.floor(Math.random() * CARS.length)]; confirmBuyCar(c); }} />
            <Pill label="Open Business" onPress={() => { const b = BUSINESSES[Math.floor(Math.random() * BUSINESSES.length)]; confirmOpenBusiness(b); }} />
            <Pill label="Invest" onPress={() => setInvestPicker(investPicker ? null : true)} />
            <Pill label="Take Loan" onPress={() => Alert.alert("Loans", "Loans are taken automatically when you can't afford a purchase.")} />
            <Pill label="Insurance" onPress={() => {
              const available = INSURANCE_TYPES.filter((ins) => !insurances[ins.id]);
              if (available.length === 0) { Alert.alert("Fully Insured", "You have all policies."); return; }
              showResult(buyInsurance(available[0].id));
            }} />
          </View>
        </View>

        {/* Investment Picker */}
        {investPicker && (
          <View style={{ backgroundColor: "#F8FAFC", borderRadius: 12, padding: 14, marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: "700", color: "#0F172A", marginBottom: 10 }}>Choose Investment</Text>
            {INVESTMENT_VEHICLES.map((v) => (
              <View key={v.id} style={{ marginBottom: 10 }}>
                <Text style={{ fontSize: 13, fontWeight: "600", color: "#0F172A" }}>{v.emoji} {v.name}</Text>
                <Text style={{ fontSize: 11, color: "#64748B", marginBottom: 6 }}>Avg {(v.avgReturn * 100).toFixed(0)}% · Min ${v.minBuy.toLocaleString()}</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                  {INVEST_AMOUNTS.map((amt) => (
                    <Pressable
                      key={amt}
                      onPress={() => doInvest(v.id, amt)}
                      disabled={money < amt || amt < v.minBuy}
                      style={{ backgroundColor: money < amt || amt < v.minBuy ? "#E2E8F0" : `${EMERALD}22`, borderRadius: 50, paddingHorizontal: 10, paddingVertical: 5, opacity: money < amt || amt < v.minBuy ? 0.4 : 1 }}
                    >
                      <Text style={{ color: EMERALD, fontSize: 11, fontWeight: "700" }}>{fmt(amt)}</Text>
                    </Pressable>
                  ))}
                  <Pressable
                    onPress={() => doInvest(v.id, money)}
                    disabled={money < v.minBuy}
                    style={{ backgroundColor: money < v.minBuy ? "#E2E8F0" : "#FEF2F2", borderRadius: 50, paddingHorizontal: 10, paddingVertical: 5, opacity: money < v.minBuy ? 0.4 : 1 }}
                  >
                    <Text style={{ color: "#EF4444", fontSize: 11, fontWeight: "700" }}>All In</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Debt Section */}
        {debts.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 15, fontWeight: "700", color: "#0F172A", marginBottom: 8 }}>Loans & Debt</Text>
            {debts.map((d) => (
              <View key={d.instanceId} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: "600", color: "#0F172A" }}>Loan</Text>
                  <Text style={{ fontSize: 12, color: "#EF4444" }}>${d.remaining.toLocaleString()} · {(d.rate * 100).toFixed(1)}% · ${d.annualPayment.toLocaleString()}/yr</Text>
                </View>
                <Pressable
                  onPress={() => {
                    const payAmt = Math.min(d.remaining, money);
                    if (payAmt <= 0) { Alert.alert("No Funds"); return; }
                    Alert.alert("Pay Debt", `Remaining: $${d.remaining.toLocaleString()}`, [{ text: "Cancel" }, { text: "$1K", onPress: () => showResult(payDebt(d.instanceId, 1000)) }, { text: "All", onPress: () => showResult(payDebt(d.instanceId, payAmt)) }]);
                  }}
                  style={{ backgroundColor: "#F3F4F6", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50 }}
                >
                  <Text style={{ color: EMERALD, fontSize: 12, fontWeight: "600" }}>Pay</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {/* Bankruptcy */}
        {totalDebt > 100000 && (
          <View style={{ alignItems: "center", marginTop: 8 }}>
            <Pill
              label="Declare Bankruptcy"
              color="#EF4444"
              onPress={() => Alert.alert("Declare Bankruptcy?", "All assets liquidated, debts wiped. 7-year credit flag.", [{ text: "Cancel" }, { text: "Do It", style: "destructive", onPress: () => showResult(declareBankruptcy()) }])}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}
