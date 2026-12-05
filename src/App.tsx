import { NavBar } from "./components/navigation/NavBar";
import { OpeningSection } from "./components/opening/OpeningSection";
import { DetailsSection } from "./components/details/DetailsSection";
import { CountdownSection } from "./components/countdown/CountdownSection";
import { RSVPSection } from "./components/rsvp/RSVPSection";
import { ClosingSection } from "./components/closing/ClosingSection";

function App() {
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
