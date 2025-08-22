import "./App.css";
import "./fonts/PokemonHollow.ttf";
import "./fonts/PokemonSolid.ttf";
import "./fonts/ArialRoundedMTBold.ttf";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import { MailProvider } from "./context/MailContext";
import Authenfication from "./components/dashboard/Authenfication";

function App() {
  return (
    <MailProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Authenfication />} />
        </Routes>
      </BrowserRouter>
    </MailProvider>
  );
}

export default App;
