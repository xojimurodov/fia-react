import React, { useState } from "react";
import { LanguageProvider } from "./i18n/LanguageContext";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TeamsSection } from "./components/TeamsSection";
import { DriversSection } from "./components/DriversSection";
import { CircuitsSection } from "./components/CircuitsSection";
import { TrophiesSection } from "./components/TrophiesSection";
import { EvolutionSection } from "./components/EvolutionSection";
import { SponsorsSection } from "./components/SponsorsSection";
import { Footer } from "./components/Footer";
import { DriverModal } from "./components/DriverModal";
import "./styles/global.css";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);

  return (
    <LanguageProvider>
      <div className="f1-root">
        {loading && <Loader onDone={() => setLoading(false)} />}

        <Navbar />
        <Hero />
        <TeamsSection onOpenDriver={setSelectedDriver} />
        <DriversSection onOpenDriver={setSelectedDriver} />
        <CircuitsSection />
        <TrophiesSection onOpenDriver={setSelectedDriver} />
        <EvolutionSection />
        <SponsorsSection />
        <Footer />

        <DriverModal driverId={selectedDriver} onClose={() => setSelectedDriver(null)} />
      </div>
    </LanguageProvider>
  );
}
