import { createContext, useContext, useMemo, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { KonstaProvider } from "konsta/react";
import { Layout } from "./components/Layout";
import {
  ApplicationPage,
  AttachmentsPage,
  CallDetailPage,
  CallsPage,
  DataPage,
  EmptyApplicationPage,
  LoginPage,
  OverviewPage,
  SchoolsPage,
  StatusPage,
  SummaryPage,
} from "./pages/Pages";

export type School = { id: number; name: string; city: string; country: string };
export type UploadedDocument = { name: string; size: string };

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
};

const StateContext = createContext<AppState | null>(null);

export function useAppState() {
  const value = useContext(StateContext);
  if (!value) throw new Error("App state is unavailable");
  return value;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage credentials />} />
      <Route element={<Layout />}>
        <Route path="/prehlad" element={<OverviewPage />} />
        <Route path="/vyzvy" element={<CallsPage />} />
        <Route path="/vyzvy/bez-otvorenej" element={<CallsPage emptyScenario />} />
        <Route path="/vyzvy/erasmus-2027" element={<CallDetailPage />} />
        <Route path="/prihlaska/prazdna" element={<EmptyApplicationPage />} />
        <Route path="/prihlaska" element={<ApplicationPage />} />
        <Route path="/prihlaska/skoly" element={<SchoolsPage />} />
        <Route path="/prihlaska/udaje" element={<DataPage />} />
        <Route path="/prihlaska/prilohy" element={<AttachmentsPage />} />
        <Route path="/prihlaska/zhrnutie" element={<SummaryPage />} />
        <Route path="/prihlaska/stav" element={<StatusPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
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
    ],
  );
  return (
    <KonstaProvider theme="ios">
      <StateContext.Provider value={value}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </StateContext.Provider>
    </KonstaProvider>
  );
}
