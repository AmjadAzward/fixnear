import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Platform, Pressable, Text, View } from "react-native";
import type { Provider } from "./mockData";
type Booking = {
  id: string;
  owner: string;
  customer: string;
  provider: Provider;
  service: string;
  price: number;
  address: string;
  date: string;
  problem: string;
  status: string;
  messages: { sender: string; text: string }[];
};
type Account = {
  id: string;
  name: string;
  login: string;
  area: string;
  available: boolean;
  role: string;
  profile?: { name: string; category: string; years: string; description: string; price: number };
  providers: Provider[];
  bookings: Booking[];
};
function useSessionState() {
  const [user, setUser] = useState<Account | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const working = useRef(false);
  const sequence = useRef(0);
  async function run(action: string, values: Record<string, unknown> = {}) {
    if (working.current) return;
    const serial = ++sequence.current;
    if (action !== "read") {
      working.current = true;
      setBusy(true);
      setError("");
    }
    try {
      const base = Platform.OS === "web" ? "" : "https://fixnear-ecru.vercel.app";
      const response = await fetch(base + "/api/account", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", "X-FixNear": "1" },
        body: JSON.stringify({ ...values, action, account: user?.id }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (serial !== sequence.current) return;
      if (!response.ok) {
        if (response.status === 401 && user) setUser(null);
        setError(result.error || "Please try again.");
        return;
      }
      setUser(result.user);
      setReady(true);
      if (action !== "read" || !ready) setError("");
      return result as { user: Account };
    } catch {
      if (serial === sequence.current) setError("Connection failed. Check your internet and try again.");
    } finally {
      if (action !== "read") {
        working.current = false;
        setBusy(false);
      }
    }
  }
  useEffect(() => {
    run("read");
    if (!user) return;
    const refresh = () => {
      if (typeof document === "undefined" || !document.hidden) run("read");
    };
    const timer = setInterval(refresh, 30000);
    if (typeof window !== "undefined") window.addEventListener?.("focus", refresh);
    return () => {
      clearInterval(timer);
      if (typeof window !== "undefined") window.removeEventListener?.("focus", refresh);
    };
  }, [user?.id]);
  const bookings = user?.bookings.filter((b) => b.owner === user.id) ?? [];
  const incoming = user?.bookings.filter((b) => b.provider.id === user.id) ?? [];
  const providerRequests = incoming
    .filter((b) => b.status !== "Cancelled")
    .map((b) => ({
      ...b,
      location: b.address,
      preferred: b.date,
      description: b.problem,
      quotationRequired: false,
    }));
  const jobs: Record<string, string> = Object.fromEntries(
    providerRequests.filter((b) => b.status !== "Requested").map((b) => [b.id, b.status]),
  );
  const completed = incoming.filter((b) => b.status === "Completed");
  const earnings = completed.reduce((total, b) => total + b.price, 0);
  const profile = user?.profile ?? {
    name: user?.name ?? "",
    category: "",
    years: "",
    description: "",
    price: 0,
  };
  return {
    user,
    ready,
    error,
    setError,
    busy,
    run,
    bookings,
    providerRequests,
    jobs,
    completed,
    earnings,
    profile,
    area: user?.area ?? "",
    providers: user?.providers ?? [],
    pending: providerRequests.filter((b) => !jobs[b.id]).length,
    updateJob: (id: string, status: string) => run("status", { id, status }),
    resetSession: () => run("logout"),
  };
}
const Session = createContext<ReturnType<typeof useSessionState> | null>(null);
export function SessionProvider({ children }: React.PropsWithChildren) {
  const value = useSessionState();
  return (
    <Session.Provider value={value}>
      {value.error ? (
        <Pressable
          style={{ backgroundColor: "#ffe4e6", padding: 14 }}
          onPress={() => {
            value.setError("");
            if (!value.ready) value.run("read");
          }}
        >
          <Text style={{ color: "#881337" }}>
            {value.error} · {value.ready ? "Dismiss" : "Retry"}
          </Text>
        </Pressable>
      ) : null}
      {value.ready ? (
        children
      ) : (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator />
        </View>
      )}
    </Session.Provider>
  );
}
export function useSession() {
  return useContext(Session)!;
}
