import { createContext, useContext, useMemo, useState } from "react";

import type { PartnerSchool } from "../data/partners";

export type School = PartnerSchool;
export type UploadedDocument = { name: string; size: string };

// Používateľ: meno zadané pri prihlásení (ak nič, použije sa testovacia Ema Nováková).
export const DEFAULT_NAME = "Ema Nováková";
// Farby profilového krúžku – všetky majú dostatočný kontrast s bielym písmenom.
const AVATAR_COLORS = ["#8b5e34", "#2f6f4f", "#3b5b92", "#8a3b5c", "#a2492f", "#5b4b8a", "#276f7a", "#6b5a12"];
export const randomAvatarColor = () => AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
// Krstné meno (prvé slovo), napr. „Lucia Müllerová“ → „Lucia“.
export const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;
// Iniciála do krúžku, napr. „lucia“ → „L“.
export const initial = (name: string) => (name.trim()[0] ?? "?").toUpperCase();
// Študentský e-mail z mena: bez diakritiky, malými písmenami, slová spojené bodkou.
export const emailFrom = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s.]/g, "")
    .trim()
    .split(/\s+/)
    .join(".") + "@student.tuke.sk";

type AppState = {
  loggedIn: boolean;
  setLoggedIn: (value: boolean) => void;
  applicationStarted: boolean;
  setApplicationStarted: (value: boolean) => void;
  submitted: boolean;
  setSubmitted: (value: boolean) => void;
  schools: School[];
  setSchools: React.Dispatch<React.SetStateAction<School[]>>;
  dataComplete: boolean;
  setDataComplete: (value: boolean) => void;
  documents: Record<string, UploadedDocument>;
  setDocuments: React.Dispatch<React.SetStateAction<Record<string, UploadedDocument>>>;
  notifications: number;
  setNotifications: (value: number) => void;
  newCall: boolean;
  setNewCall: (value: boolean) => void;
  userName: string;
  setUserName: (value: string) => void;
  avatarColor: string;
  setAvatarColor: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
};

const StateContext = createContext<AppState | null>(null);

export function useAppState() {
  const value = useContext(StateContext);
  if (!value) throw new Error("App state is unavailable");
  return value;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [applicationStarted, setApplicationStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [schools, setSchools] = useState<School[]>([]);
  const [dataComplete, setDataComplete] = useState(false);
  const [documents, setDocuments] = useState<Record<string, UploadedDocument>>({
    cv: { name: "cv.pdf", size: "240 kB" },
    motivation: { name: "motivacny_list.pdf", size: "180 kB" },
    transcript: { name: "vypis_znamok.pdf", size: "1,1 MB" },
    plan: { name: "studijny_plan.pdf", size: "320 kB" },
  });
  const [notifications, setNotifications] = useState(1);
  const [newCall, setNewCall] = useState(false);
  const [userName, setUserName] = useState(DEFAULT_NAME);
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const [email, setEmail] = useState(emailFrom(DEFAULT_NAME));
  const value = useMemo(
    () => ({
      loggedIn,
      setLoggedIn,
      applicationStarted,
      setApplicationStarted,
      submitted,
      setSubmitted,
      schools,
      setSchools,
      dataComplete,
      setDataComplete,
      documents,
      setDocuments,
      notifications,
      setNotifications,
      newCall,
      setNewCall,
      userName,
      setUserName,
      avatarColor,
      setAvatarColor,
      email,
      setEmail,
    }),
    [
      loggedIn,
      applicationStarted,
      submitted,
      schools,
      dataComplete,
      documents,
      notifications,
      newCall,
      userName,
      avatarColor,
      email,
    ],
  );
  return <StateContext.Provider value={value}>{children}</StateContext.Provider>;
}
