import { useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useGameStore } from "../store/gameStore";
import { SPORTS_LIST, LEAGUES } from "../systems/sports";
import { ArrowLeft, Trophy } from "lucide-react-native";

const TEAL = "#14B8A6";

export default function SportsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedSport, setSelectedSport] = useState(null);
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedTradeTeam, setSelectedTradeTeam] = useState(null);

  const age = useGameStore((s) => s.age);
  const sportsCareer = useGameStore((s) => s.sportsCareer);
  const joinSchoolTeam = useGameStore((s) => s.joinSchoolTeam);
  const requestTryout = useGameStore((s) => s.requestTryout);
  const acceptDraftOffer = useGameStore((s) => s.acceptDraftOffer);
  const trainSkill = useGameStore((s) => s.trainSkill);
  const requestTrade = useGameStore((s) => s.requestTrade);
  const usePerformanceEnhancer = useGameStore((s) => s.usePerformanceEnhancer);
  const retireFromSports = useGameStore((s) => s.retireFromSports);

  const showResult = (result) => {
    if (!result) return;
    Alert.alert(result.title || (result.ok ? "Success" : "Failed"), result.outcome || result.reason || "");
  };

  const currentSport = sportsCareer ? SPORTS_LIST.find((s) => s.id === sportsCareer.sport) : null;
  const currentLeague = sportsCareer?.leagueId ? LEAGUES.find((l) => l.id === sportsCareer.leagueId) : null;
  const currentTeam = currentLeague?.teams.find((t) => t.id === sportsCareer?.teamId);

  const sportForTryout = selectedSport ? SPORTS_LIST.find((s) => s.id === selectedSport) : null;
  const leaguesForSport = selectedSport ? LEAGUES.filter((l) => l.sport === selectedSport) : [];
  const teamsForLeague = selectedLeague ? LEAGUES.find((l) => l.id === selectedLeague)?.teams || [] : [];
  const positionsForSport = sportForTryout?.positions || [];

  const tradeLeague = sportsCareer?.leagueId ? LEAGUES.find((l) => l.id === sportsCareer.leagueId) : null;
  const tradeTeams = tradeLeague?.teams.filter((t) => t.id !== sportsCareer?.teamId) || [];

  const active = sportsCareer && !sportsCareer.retired;
  const notBanned = active && sportsCareer.banYearsLeft <= 0;

  return (
    <View style={{ flex: 1, backgroundColor: '#F2E9D8', paddingTop: insets.top }}>
      {/* Header */}
      <View style={{ backgroundColor: '#F2E9D8', flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14 }}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ArrowLeft size={22} color="#FFFFFF" strokeWidth={2.5} />
        </Pressable>
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700", marginLeft: 14 }}>Sports</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32 }} showsVerticalScrollIndicator={false}>
        {/* Age < 12 message */}
        {age < 12 && (
          <View style={{ backgroundColor: "#F0FDFA", borderRadius: 4, padding: 16, marginBottom: 16 }}>
            <Text style={{ color: TEAL, fontSize: 15, fontWeight: "600", textAlign: "center" }}>Join a school team at age 12!</Text>
          </View>
        )}

        {/* Hall of Fame badge */}
        {sportsCareer?.hallOfFame && (
          <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#FFFBEB", borderRadius: 4, padding: 14, marginBottom: 16, gap: 8 }}>
            <Trophy size={20} color="#F59E0B" strokeWidth={2} />
            <Text style={{ color: "#92400E", fontSize: 14, fontWeight: "700" }}>Hall of Fame Inductee</Text>
          </View>
        )}

        {/* Current sport card */}
        {active && (
          <View style={{ backgroundColor: "#F0FDFA", borderRadius: 4, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: "#CCFBF1" }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#0F172A", marginBottom: 4 }}>
              {currentSport?.emoji} {currentSport?.label}
            </Text>
            <Text style={{ color: "#64748B", fontSize: 13, marginBottom: 2 }}>
              {currentTeam ? currentTeam.name : sportsCareer.onSchoolTeam ? "School Team" : "Free Agent"}
              {currentLeague ? ` · ${currentLeague.label}` : ""}
            </Text>
            {sportsCareer.salary > 0 && (
              <Text style={{ color: TEAL, fontSize: 14, fontWeight: "600", marginTop: 4 }}>
                ${sportsCareer.salary.toLocaleString()}/yr
              </Text>
            )}
            <Text style={{ color: "#64748B", fontSize: 13, marginTop: 6 }}>
              Greatness: {sportsCareer.greatness} · Fitness: {sportsCareer.fitness} · Seasons: {sportsCareer.seasonsPlayed}
            </Text>
          </View>
        )}

        {/* Retired card */}
        {sportsCareer?.retired && !sportsCareer.hallOfFame && (
          <View style={{ backgroundColor: "#F8FAFC", borderRadius: 4, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: "#E2E8F0" }}>
            <Text style={{ fontSize: 15, fontWeight: "600", color: "#0F172A" }}>
              {currentSport?.emoji} Retired from {currentSport?.label}
            </Text>
            <Text style={{ color: "#64748B", fontSize: 13, marginTop: 4 }}>
              {sportsCareer.seasonsPlayed} seasons · {sportsCareer.championships} championships · Greatness {sportsCareer.greatness}
            </Text>
          </View>
        )}

        {/* Draft offer */}
        {sportsCareer?.onSchoolTeam && age >= 18 && !sportsCareer.leagueId && (
          <Pressable
            onPress={() => showResult(acceptDraftOffer())}
            style={{ backgroundColor: '#F2E9D8', borderRadius: 4, padding: 14, marginBottom: 16, alignItems: "center" }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 15, fontWeight: "700" }}>Accept Draft Offer</Text>
          </Pressable>
        )}

        {/* Actions (if in active sport) */}
        {notBanned && (
          <View style={{ marginBottom: 16 }}>
            {/* Train */}
            {Object.keys(sportsCareer.skills).length > 0 && (
              <View style={{ marginBottom: 12 }}>
                <Text style={{ color: "#0F172A", fontSize: 14, fontWeight: "600", marginBottom: 8 }}>Train</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  {Object.entries(sportsCareer.skills).map(([skill, level]) => (
                    <Pressable
                      key={skill}
                      onPress={() => showResult(trainSkill(skill))}
                      style={{ backgroundColor: "#F0FDFA", borderRadius: 3, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: "#CCFBF1" }}
                    >
                      <Text style={{ color: TEAL, fontSize: 13, fontWeight: "600" }}>{skill} ({level})</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Request Trade */}
            {sportsCareer.leagueId && tradeTeams.length > 0 && (
              <View style={{ marginBottom: 12 }}>
                <Text style={{ color: "#0F172A", fontSize: 14, fontWeight: "600", marginBottom: 8 }}>Request Trade</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={{ flexDirection: "row", gap: 8 }}>
                    {tradeTeams.map((team) => (
                      <Pressable
                        key={team.id}
                        onPress={() => showResult(requestTrade(team.id))}
                        style={{ backgroundColor: "#F8FAFC", borderRadius: 3, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: "#E2E8F0" }}
                      >
                        <Text style={{ color: "#0F172A", fontSize: 13 }}>{team.name}</Text>
                      </Pressable>
                    ))}
                  </View>
                </ScrollView>
              </View>
            )}

            {/* Retire pill */}
            <Pressable
              onPress={() => Alert.alert("Retire?", "End your sports career?", [{ text: "Cancel" }, { text: "Retire", style: "destructive", onPress: () => showResult(retireFromSports()) }])}
              style={{ backgroundColor: "#FEF2F2", borderRadius: 3, paddingHorizontal: 14, paddingVertical: 10, alignSelf: "flex-start", borderWidth: 1, borderColor: "#FECACA" }}
            >
              <Text style={{ color: "#EF4444", fontSize: 13, fontWeight: "600" }}>Retire</Text>
            </Pressable>
          </View>
        )}

        {/* Available sports list */}
        {(!sportsCareer || sportsCareer.retired) && age >= 12 && (
          <View>
            <Text style={{ color: "#0F172A", fontSize: 16, fontWeight: "700", marginBottom: 12 }}>
              {age >= 18 ? "Available Sports" : "School Sports"}
            </Text>
            {SPORTS_LIST.map((sport) => (
              <Pressable
                key={sport.id}
                onPress={() => {
                  if (selectedSport === sport.id) {
                    setSelectedSport(null);
                    setSelectedLeague(null);
                    setSelectedTeam(null);
                    setSelectedPosition(null);
                  } else {
                    setSelectedSport(sport.id);
                    setSelectedLeague(null);
                    setSelectedTeam(null);
                    setSelectedPosition(null);
                  }
                }}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: "#F1F5F9",
                  backgroundColor: selectedSport === sport.id ? "#F0FDFA" : "#FFFFFF",
                }}
              >
                <Text style={{ fontSize: 22, marginRight: 12 }}>{sport.emoji}</Text>
                <Text style={{ color: "#0F172A", fontSize: 15, fontWeight: "500" }}>{sport.label}</Text>
              </Pressable>
            ))}

            {/* Join school team (age 12-18) */}
            {selectedSport && age >= 12 && age <= 18 && (
              <Pressable
                onPress={() => showResult(joinSchoolTeam(selectedSport))}
                style={{ backgroundColor: '#F2E9D8', borderRadius: 3, paddingVertical: 12, alignItems: "center", marginTop: 14 }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "700" }}>Join School Team</Text>
              </Pressable>
            )}

            {/* Pro tryout flow (age 18+) */}
            {selectedSport && age >= 18 && (
              <View style={{ marginTop: 14 }}>
                <Text style={{ color: "#64748B", fontSize: 13, marginBottom: 8 }}>Select league:</Text>
                {leaguesForSport.map((league) => (
                  <Pressable
                    key={league.id}
                    onPress={() => { setSelectedLeague(league.id); setSelectedTeam(null); setSelectedPosition(null); }}
                    style={{ paddingVertical: 10, paddingHorizontal: 12, backgroundColor: selectedLeague === league.id ? "#F0FDFA" : "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F1F5F9" }}
                  >
                    <Text style={{ color: selectedLeague === league.id ? TEAL : "#0F172A", fontSize: 14 }}>{league.label} ({league.country})</Text>
                  </Pressable>
                ))}

                {selectedLeague && (
                  <>
                    <Text style={{ color: "#64748B", fontSize: 13, marginTop: 12, marginBottom: 8 }}>Select team:</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      <View style={{ flexDirection: "row", gap: 8 }}>
                        {teamsForLeague.map((team) => (
                          <Pressable
                            key={team.id}
                            onPress={() => { setSelectedTeam(team.id); setSelectedPosition(null); }}
                            style={{ backgroundColor: selectedTeam === team.id ? "#F0FDFA" : "#F8FAFC", borderRadius: 3, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: selectedTeam === team.id ? TEAL : "#E2E8F0" }}
                          >
                            <Text style={{ color: selectedTeam === team.id ? TEAL : "#0F172A", fontSize: 12 }}>{team.name}</Text>
                          </Pressable>
                        ))}
                      </View>
                    </ScrollView>
                  </>
                )}

                {selectedTeam && (
                  <>
                    <Text style={{ color: "#64748B", fontSize: 13, marginTop: 12, marginBottom: 8 }}>Select position:</Text>
                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                      {positionsForSport.map((pos) => (
                        <Pressable
                          key={pos}
                          onPress={() => setSelectedPosition(pos)}
                          style={{ backgroundColor: selectedPosition === pos ? "#F0FDFA" : "#F8FAFC", borderRadius: 3, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: selectedPosition === pos ? TEAL : "#E2E8F0" }}
                        >
                          <Text style={{ color: selectedPosition === pos ? TEAL : "#0F172A", fontSize: 12 }}>{pos}</Text>
                        </Pressable>
                      ))}
                    </View>
                  </>
                )}

                {selectedLeague && selectedTeam && selectedPosition && (
                  <Pressable
                    onPress={() => showResult(requestTryout(selectedLeague, selectedTeam, selectedPosition))}
                    style={{ backgroundColor: '#F2E9D8', borderRadius: 3, paddingVertical: 12, alignItems: "center", marginTop: 14 }}
                  >
                    <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "700" }}>Request Tryout</Text>
                  </Pressable>
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
