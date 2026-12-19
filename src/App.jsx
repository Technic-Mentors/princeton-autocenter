import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import CarTips from "./pages/CarTips";
import BlogPost from "./pages/BlogPost";
import Podcast from "./pages/Podcast";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Appointments from "./pages/Appointments";
import NotFound from "./pages/NotFound";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp";
import MobileQuickActions from "./components/common/MobileQuickActions";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/car-tips" element={<CarTips />} />
          <Route path="/car-tips/:slug" element={<BlogPost />} />
          <Route path="/podcast" element={<Podcast />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <MobileQuickActions />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
