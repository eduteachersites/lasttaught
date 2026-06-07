import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import LandingPage from "./components/LandingPage";
import PrivacyPage from "./components/PrivacyPage";
import TermsPage from "./components/TermsPage";
import DataManagementPage from "./components/DataManagementPage";
import { DonationPopup } from "./components/DonationPopup";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <DonationPopup />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<Home />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/data" element={<DataManagementPage />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
