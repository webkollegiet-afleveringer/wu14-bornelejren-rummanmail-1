import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutPage from "./pages/about";
import HomePage from "./pages/index";
import SponserPage from "./pages/sponsor";
import ThanksPage from "./pages/thanks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/sponser" element={<SponserPage />} />
        <Route path="/thanks" element={<ThanksPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
