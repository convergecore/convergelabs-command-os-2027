"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ClientChart({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return (
    <div className="h-full w-full min-w-0">
      {mounted ? children : <div className="h-full w-full animate-pulse rounded-md bg-gradient-to-r from-white/[0.015] via-white/[0.035] to-white/[0.015]" aria-label="A carregar visualização" />}
    </div>
  );
}
