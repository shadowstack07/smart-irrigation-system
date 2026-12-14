import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarDays, Droplets, LayoutGrid, LogOut, Sprout } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/AuthContext";

const NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/fields", label: "Fields", icon: Sprout },
  { to: "/schedule", label: "Schedule", icon: CalendarDays },
];

export function Wordmark() {
  return (
    <Link to="/" className="group flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
        <Droplets className="h-4 w-4" strokeWidth={2} />
      </span>
      <span className="font-heading text-[17px] tracking-tight">
        Irriga<span className="text-accent">Smart</span>
      </span>
    </Link>
  );
}

export default function AppShell({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout } = useAuth();

  return (
