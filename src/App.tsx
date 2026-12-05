import { useEffect } from "react";
import { NavBar } from "./components/navigation/NavBar";
import { OpeningSection } from "./components/opening/OpeningSection";
import { DetailsSection } from "./components/details/DetailsSection";
import { CountdownSection } from "./components/countdown/CountdownSection";
import { RSVPSection } from "./components/rsvp/RSVPSection";
import { ClosingSection } from "./components/closing/ClosingSection";
import { trackEvent } from "./data/analyticsService";
import { useScrollBottomTracking } from "./hooks/useScrollBottomTracking";

function App() {
  useEffect(() => {
    trackEvent("pageview");
  }, []);
  useScrollBottomTracking();

  return (
    <>
      <NavBar />
      <main>
        <OpeningSection />
        <DetailsSection />
        <CountdownSection />
        <RSVPSection />
      </main>
      <ClosingSection />
    </>
  );
}

export default App;
