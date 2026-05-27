import { useAuth } from "@/utils/auth/useAuth";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import AppErrorBoundary from "../components/AppErrorBoundary";

SplashScreen.preventAutoHideAsync().catch(() => {});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      cacheTime: 1000 * 60 * 30,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Catch any unhandled promise rejections so they don't silently break things.
if (typeof globalThis !== "undefined" && !globalThis.__al_unhandled_set__) {
  globalThis.__al_unhandled_set__ = true;
  try {
    // RN built-in
    const oldHandler = globalThis.ErrorUtils?.getGlobalHandler?.();
    globalThis.ErrorUtils?.setGlobalHandler?.((err, isFatal) => {
      try {
        // eslint-disable-next-line no-console
        console.warn("[GlobalError]", isFatal ? "FATAL" : "warn", err?.message || err);
      } catch {}
      if (typeof oldHandler === "function") {
        try {
          oldHandler(err, isFatal);
        } catch {}
      }
    });
  } catch {}
}

export default function RootLayout() {
  const { initiate, isReady } = useAuth();

  useEffect(() => {
    try {
      initiate();
    } catch {
      // initiate is defensive but never re-throw to the layout
    }
  }, [initiate]);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <AppErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#0A0A0F" }}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              animation: "fade",
              contentStyle: { backgroundColor: "#0A0A0F" },
            }}
            initialRouteName="index"
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="life" />
            <Stack.Screen name="event" />
            <Stack.Screen name="death" />
            <Stack.Screen name="recap" />
            <Stack.Screen name="jobs" />
            <Stack.Screen name="relationships" />
            <Stack.Screen name="crime" />
            <Stack.Screen name="activities" />
            <Stack.Screen name="wealth" />
            <Stack.Screen name="politics" />
            <Stack.Screen name="fame" />
            <Stack.Screen name="sports" />
            <Stack.Screen name="royalty" />
            <Stack.Screen name="education" />
            <Stack.Screen name="mafia" />
          </Stack>
        </GestureHandlerRootView>
      </QueryClientProvider>
    </AppErrorBoundary>
  );
}
