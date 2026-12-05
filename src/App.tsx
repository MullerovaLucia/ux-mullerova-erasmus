import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { KonstaProvider } from "konsta/react";
import { AppStateProvider } from "./state/AppState";
import { LanguageProvider } from "./state/Language";
import { Layout } from "./components/Layout";
import { LoginPage } from "./pages/LoginPage";
import { OverviewPage } from "./pages/OverviewPage";
import { CallsPage } from "./pages/CallsPage";
import { CallDetailPage } from "./pages/CallDetailPage";
import { EmptyApplicationPage } from "./pages/EmptyApplicationPage";
import { ApplicationPage } from "./pages/ApplicationPage";
import { SchoolsPage } from "./pages/SchoolsPage";
import { DataPage } from "./pages/DataPage";
import { AttachmentsPage } from "./pages/AttachmentsPage";
import { SummaryPage } from "./pages/SummaryPage";
import { StatusPage } from "./pages/StatusPage";
import { DestinationsPage } from "./pages/DestinationsPage";
import { FaqPage } from "./pages/FaqPage";
import { GuidePage } from "./pages/GuidePage";
import { LearningAgreementPage } from "./pages/LearningAgreementPage";
import { LearningAgreementStatusPage } from "./pages/LearningAgreementStatusPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/prehlad" element={<OverviewPage />} />
        <Route path="/vyzvy" element={<CallsPage />} />
        <Route path="/vyzvy/bez-otvorenej" element={<CallsPage emptyScenario />} />
        <Route path="/vyzvy/erasmus-2027" element={<CallDetailPage />} />
        <Route path="/destinacie" element={<DestinationsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/postup" element={<GuidePage />} />
        <Route path="/prihlaska/prazdna" element={<EmptyApplicationPage />} />
        <Route path="/prihlaska" element={<ApplicationPage />} />
        <Route path="/prihlaska/skoly" element={<SchoolsPage />} />
        <Route path="/prihlaska/udaje" element={<DataPage />} />
        <Route path="/prihlaska/prilohy" element={<AttachmentsPage />} />
        <Route path="/prihlaska/zhrnutie" element={<SummaryPage />} />
        <Route path="/prihlaska/stav" element={<StatusPage />} />
        <Route path="/learning-agreement" element={<LearningAgreementPage />} />
        <Route path="/learning-agreement/stav" element={<LearningAgreementStatusPage />} />
        <Route path="/learning-agreement/zmena" element={<LearningAgreementPage change />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <KonstaProvider theme="ios">
      <LanguageProvider>
        <AppStateProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AppStateProvider>
      </LanguageProvider>
    </KonstaProvider>
  );
}
