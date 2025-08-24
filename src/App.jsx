import { Routes, Route, useLocation } from "react-router-dom";

import NavbarComponent from "./components/NavbarComponent";
import FooterComponent from "./components/FooterComponent";

import HomePage from "./pages/HomePage";
import KelasPage from "./pages/KelasPage";
import TestimonialPages from "./pages/TestimonialPages";
import SyaratKetenPage from "./pages/SyaratKetenPage";
import FaqPage from "./pages/FaqPage";


function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
<div style={{
        background: isHome
          ? "linear-gradient(to left, #f7797d, #fbd786, #c6ffdd)"
          : "#ffffff",
        minHeight: "100vh",
            }}
    >
  
  <NavbarComponent />

  <div style={{ marginTop: "70px" }}>
  <Routes>
    <Route path="/" Component={HomePage} />
    <Route path="/kelas" Component={KelasPage} />
    <Route path="/testimonial" Component={TestimonialPages} />
    <Route path="/faq" Component={FaqPage} />
    <Route path="/syaratketen" Component={SyaratKetenPage} />
  </Routes>
    <FooterComponent /> 
</div>
</div>
);
}

export default App;


