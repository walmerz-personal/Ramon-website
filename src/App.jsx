import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';
import Home from './pages/Home';
import About from './pages/About';
import NewsEvents from './pages/NewsEvents';
import Store from './pages/Store';
import Services from './pages/Services';
import Contact from './pages/Contact';
import PageTransition from './components/PageTransition';

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <div className="app-container">
            <Header />
            <main className="main-content">
              <Routes>
                <Route element={<PageTransition />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="news-and-events" element={<NewsEvents />} />
                  <Route path="performances" element={<Navigate to="/news-and-events" replace />} />
                  <Route path="commissions" element={<Navigate to="/services#commissions" replace />} />
                  <Route path="store" element={<Store />} />
                  <Route path="services" element={<Services />} />
                  <Route path="contact" element={<Contact />} />
                </Route>
              </Routes>
            </main>
            <Footer />
            <AudioPlayer />
          </div>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;
