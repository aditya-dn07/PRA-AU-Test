"use client";

import { createContext, useContext } from "react";
import type { HeaderSettingsData } from "@/lib/header-settings";

const HeaderSettingsContext = createContext<HeaderSettingsData | null | undefined>(undefined);

export function useHeaderSettings() {
  return useContext(HeaderSettingsContext);
}

export default function HeaderSettingsProvider({ settings, children }: {
  settings: HeaderSettingsData | null;
  children: React.ReactNode;
}) {
  return <HeaderSettingsContext.Provider value={settings}>{children}</HeaderSettingsContext.Provider>;
}
