import React, { createContext, useContext, useState } from "react";
import { bookings as samples, providerRequests } from "./mockData";

type Booking = (typeof samples)[number] & { address?: string; problem?: string };
type JobStatus = "Accepted" | "Rejected" | "On the way" | "Completed";

function useSessionState() {
  const [bookings, setBookings] = useState<Booking[]>(samples);
  const [area, setArea] = useState("Colombo 07");
  const [messages, setMessages] = useState<Record<string, string[]>>({});
  const [profile, setProfile] = useState({
    name: "Nuwan Perera",
    category: "Plumbing",
    years: "9",
    description: "",
  });
  const [jobs, setJobs] = useState<Record<string, JobStatus>>({ initial: "Accepted" });
  const pending = providerRequests.filter((r) => !jobs[r.id]).length;
  function updateJob(id: string, status: JobStatus) {
    setJobs((prev) => ({ ...prev, [id]: status }));
  }
  function resetSession() {
    setBookings(samples);
    setArea("Colombo 07");
    setMessages({});
    setJobs({ initial: "Accepted" });
    setProfile({ name: "Nuwan Perera", category: "Plumbing", years: "9", description: "" });
  }
  return {
    resetSession,
    bookings,
    setBookings,
    area,
    setArea,
    messages,
    setMessages,
    profile,
    setProfile,
    jobs,
    updateJob,
    pending,
  };
}

const Session = createContext<ReturnType<typeof useSessionState> | null>(null);
export function DemoSession({ children }: React.PropsWithChildren) {
  return <Session.Provider value={useSessionState()}>{children}</Session.Provider>;
}
export function useDemo() {
  const session = useContext(Session);
  if (!session) throw new Error("Missing DemoSession");
  return session;
}
