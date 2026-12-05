import { createContext, useContext, useMemo, useState } from "react";

import type { PartnerSchool } from "../data/partners";
import type { LaCourse } from "../data/learningAgreement";

export type School = PartnerSchool;
// url = dočasná adresa súboru v prehliadači (na náhľad), type = typ súboru (napr. application/pdf).
export type UploadedDocument = { name: string; size: string; url?: string; type?: string };

// Používateľ: meno zadané pri prihlásení (ak nič, použije sa testovacia Ema Nováková).
export const DEFAULT_NAME = "Ema Nováková";
// Farby profilového krúžku – všetky majú dostatočný kontrast s bielym písmenom.
const AVATAR_COLORS = ["#8b5e34", "#2f6f4f", "#3b5b92", "#8a3b5c", "#a2492f", "#5b4b8a", "#276f7a", "#6b5a12"];
export const randomAvatarColor = () => AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
// TUKE login je skratka (napr. „lm226av“), nie meno. Testovacie meno preto vyberieme
// podľa prvého písmena loginu – každé písmeno má jedno vymyslené meno.
const NAMES_BY_LETTER: Record<string, string> = {
  a: "Adam Kováč",
  b: "Barbora Horváthová",
  c: "Cyril Novotný",
  d: "Dominika Vargová",
  e: "Ema Nováková",
  f: "Filip Tóth",
  g: "Gabriela Kollárová",
  h: "Hana Balážová",
  i: "Igor Molnár",
  j: "Jana Šimková",
  k: "Kristína Poláková",
  l: "Lucia Krajčírová",
  m: "Martin Lukáč",
  n: "Natália Benková",
  o: "Oliver Bartoš",
  p: "Petra Gajdošová",
  q: "Quido Hruška",
  r: "Rebeka Szabová",
  s: "Samuel Hudák",
  t: "Tereza Fialová",
  u: "Uršuľa Mrázová",
  v: "Viktor Pavlík",
  w: "Walter Krátky",
  x: "Xénia Švecová",
  y: "Yvona Michalková",
  z: "Zuzana Holubová",
};
export const nameFromLogin = (login: string) =>
  NAMES_BY_LETTER[login.trim().charAt(0).toLowerCase()] ?? DEFAULT_NAME;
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

// Údaje doplnené študentom v časti Údaje (potrebné pre Zhrnutie a PDF prihlášky).
export type ApplicationData = {
  phone: string;
  language: string; // kód jazyka, napr. "en"
  level: string; // A1–C2
  proof: "self" | "cert";
  activities: string;
};

// Learning Agreement: ku každému predmetu FEI (id) vybraná náhrada a dátum odoslania (null = neodoslaný).
// change = počas mobility odoslaná zmena predmetov (kedy a čo sa zmenilo), čaká na schválenie.
// closed = id predmetu FEI, ktorého náhrada sa na partnerskej škole neotvorila (problémový scenár PS3).
export type LearningAgreement = {
  picks: Record<string, LaCourse>;
  submittedAt: string | null;
  change?: { at: string; items: string[] };
  closed?: string;
};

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
  applicationData: ApplicationData;
  setApplicationData: (value: ApplicationData) => void;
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
  // Dokumenty, ktoré si študent odškrtol ako pripravené (Prehľad aj Detail výzvy zdieľajú ten istý zoznam).
  preparedDocs: string[];
  togglePreparedDoc: (id: string) => void;
  // Testovací režim: simulovaný čas (0 = dnes, prihlasovanie otvorené … 5 = po mobilite).
  simStage: number;
  setSimStage: (value: number) => void;
  learningAgreement: LearningAgreement;
  setLearningAgreement: React.Dispatch<React.SetStateAction<LearningAgreement>>;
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
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    phone: "",
    language: "en",
    level: "B2",
    proof: "self",
    activities: "",
  });
  // Na začiatku nie je nahratý žiadny dokument – študent nahrá všetkých 5 sám.
  const [documents, setDocuments] = useState<Record<string, UploadedDocument>>({});
  const [notifications, setNotifications] = useState(1);
  const [newCall, setNewCall] = useState(false);
  const [userName, setUserName] = useState(DEFAULT_NAME);
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const [email, setEmail] = useState(emailFrom(DEFAULT_NAME));
  const [preparedDocs, setPreparedDocs] = useState<string[]>([]);
  const [simStage, setSimStage] = useState(0);
  const [learningAgreement, setLearningAgreement] = useState<LearningAgreement>({ picks: {}, submittedAt: null });
  const togglePreparedDoc = (id: string) =>
    setPreparedDocs((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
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
      applicationData,
      setApplicationData,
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
      preparedDocs,
      togglePreparedDoc,
      simStage,
      setSimStage,
      learningAgreement,
      setLearningAgreement,
    }),
    [
      loggedIn,
      applicationStarted,
      submitted,
      schools,
      dataComplete,
      applicationData,
      documents,
      notifications,
      newCall,
      userName,
      avatarColor,
      email,
      preparedDocs,
      simStage,
      learningAgreement,
    ],
  );
  return <StateContext.Provider value={value}>{children}</StateContext.Provider>;
}
