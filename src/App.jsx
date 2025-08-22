import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import PureCounter from "@srexi/purecounterjs"; // Import PureCounter
import HeaderMenu from "./layouts/HeaderMenu";
import Main from "./ui/Main";
import Home from "./pages/Home";
import FooterMenu from "./layouts/FooterMenu";
import ScrollTop from "./layouts/ScrollTop";
import KnowledgeCentreSection from "./features/sections/KnowledgeCentreSection";
import BlogSection from "./features/sections/BlogSection";
function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    // Initialize PureCounter
    new PureCounter();
  }, []);
  return (
    <>
      <Router>
        <HeaderMenu />
        <Main>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/knowledgeCentre" element={<KnowledgeCentreSection/>}/>
          <Route path="/blog" element={<BlogSection/>}/>
          </Routes>
        </Main>

        <FooterMenu />
      </Router>
      {/* <ScrollTop /> */}
    </>
  );
}

export default App;
