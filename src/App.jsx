import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Slideshow from "./components/Slideshow";
import About from "./pages/About";
import Overview from "./components/Overview";
import Footer from "./components/Footer";          // ← 1. import

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Slideshow />} />
        <Route path="/about" element={<About />} />
        <Route path="/overview" element={<Overview />} />
      </Routes>
      <Footer />                                   {/* ← 2. add here */}
    </BrowserRouter>
  );
}