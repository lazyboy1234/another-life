/**
 * AppErrorBoundary — catches any uncaught render error in the React tree,
 * shows a friendly fallback UI, and lets the user reload.
 *
 * Wrap the app's root layout with this so a single broken screen doesn't
 * leave the user staring at a blank screen.
 */

import React from "react";
import { Text, View, Pressable, ScrollView } from "react-native";
import { RefreshCw, AlertTriangle } from "lucide-react-native";

const BG = "#0A0A0F";
const CARD_BG = "#111827";
const RED = "#EF4444";
const GOLD = "#F59E0B";

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Best-effort console log — never throws from inside catch.
    try {
      // eslint-disable-next-line no-console
      console.error("[AppErrorBoundary]", error, info?.componentStack || "");
      this.setState({ info });
    } catch {}
  }

  reset = () => {
    this.setState({ error: null, info: null });
  };

  render() {
    if (!this.state.error) return this.props.children;

    const err = this.state.error;
    const message = (err && (err.message || String(err))) || "Unknown error";
    const stack = err && err.stack ? String(err.stack).split("\n").slice(0, 8).join("\n") : "";

    return (
      <View
        style={{
          flex: 1,
          backgroundColor: BG,
          paddingHorizontal: 24,
          paddingTop: 80,
          paddingBottom: 40,
        }}
      >
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginBottom: 24,
            }}
          >
            <AlertTriangle size={28} color={RED} strokeWidth={2} />
            <Text
              style={{
                color: "#F9FAFB",
                fontSize: 22,
                fontWeight: "900",
                letterSpacing: 0.4,
              }}
            >
              Something broke
            </Text>
          </View>

          <Text style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 20, marginBottom: 22 }}>
            The app hit an error and couldn't render. Tap reset to clear and try again. Your save is
            preserved.
          </Text>

          <View
            style={{
              backgroundColor: CARD_BG,
              borderRadius: 14,
              padding: 14,
              borderWidth: 1,
              borderColor: "rgba(239,68,68,0.2)",
              marginBottom: 18,
            }}
          >
            <Text style={{ color: GOLD, fontSize: 11, fontWeight: "700", marginBottom: 6, letterSpacing: 1.2 }}>
              ERROR
            </Text>
            <Text style={{ color: "#F9FAFB", fontSize: 13, lineHeight: 18 }} selectable>
              {message}
            </Text>
            {stack ? (
              <Text
                style={{ color: "#6B7280", fontSize: 10, lineHeight: 14, marginTop: 10, fontFamily: "Courier" }}
                selectable
              >
                {stack}
              </Text>
            ) : null}
          </View>

          <Pressable
            onPress={this.reset}
            style={({ pressed }) => ({
              backgroundColor: "#8B5CF6",
              borderRadius: 14,
              paddingVertical: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: pressed ? 0.85 : 1,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <RefreshCw size={16} color="#FFFFFF" strokeWidth={2.4} />
            <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "800", letterSpacing: 0.5 }}>
              Reset and try again
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }
}
