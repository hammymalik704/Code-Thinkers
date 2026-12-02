import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/common/navbar";
import Footer from "./components/common/footer";
import WhatsAppButton from "./components/common/whatsappbutton";
import Home from "./components/mainpages/home";
import About from "./components/mainpages/about";
import ServicePage from "./components/mainpages/servicepage";
import Projects from "./components/mainpages/projects";
import Apply from "./components/mainpages/apply";
import ServicesRequest from "./components/mainpages/servicesrequest";
import Team from "./components/mainpages/team";
import Blog from "./components/mainpages/blog";
import ContactUs from "./components/mainpages/contactus";
import NotFound from "./components/mainpages/notfound";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/services" element={<Navigate to="/services/software" replace />} /> */}
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/apply/:slug" element={<Apply />} />
        <Route path="/apply/job" element={<Apply />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/apply/:slug" element={<Apply />} />
        <Route path="/apply/get-services" element={<ServicesRequest />} />
        <Route path="/services-request" element={<ServicesRequest />} />
        <Route path="/team" element={<Team />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default App;
