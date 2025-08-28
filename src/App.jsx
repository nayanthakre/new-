import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css"; 

import VideoBackground from "./component/VideoBackground";
import Home from "./pages/Home";
import Service from "./pages/Service";
import Header from "./component/Header"; // ✅ import header
import Showrrom from "./pages/Showrrom";
import Info from "./pages/info";
import PartsDepartmanet from "./pages/PartsDepartmanet";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <Router>
      <VideoBackground />
      <Header />



      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/showroom" element={<Showrrom />} />
        <Route path="/PartsDepartment" element={<PartsDepartmanet />} />
        <Route path="/info" element={<Info />} />
        <Route path="/AboutUs" element={<AboutUs />} />
      </Routes>
    </Router>
  );
}

export default App;
