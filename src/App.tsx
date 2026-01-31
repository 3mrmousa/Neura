import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Blog from "./components/Blog";
import NavBar from "./components/shared/NavBar";

function App() {
  return (
    <>
    <NavBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </>
  );
}

export default App;
