import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Services from './pages/Services';
import Contact from './pages/Contact';
import About from './pages/About';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-body text-text-main bg-bg selection:bg-primary selection:text-white overflow-x-hidden">
        {/* Soft Ambient Glows */}
        <div className="fixed top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="fixed bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-action/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

        <Navbar />
        <main className="flex-grow pt-20 relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <AIConsultant />
        <Footer />
      </div>
    </Router>
  );
};

export default App;