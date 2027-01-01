import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProjectsList from './components/ProjectsList';
import ProjectDetail from './components/ProjectDetail';
import PrivacyPolicy from './components/PrivacyPolicy';
import ImBarberPrivacyPolicy from './components/ImBarberPrivacyPolicy';
import TableTennisPrivacyPolicy from './components/TableTennisPrivacyPolicy';
import ChampionsPrivacyPolicy, { PICKLEBALL, TENNIS, BADMINTON, FOOSBALL } from './components/ChampionsPrivacyPolicy';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 relative">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsList />} />
              <Route path="/projects/:projectId" element={<ProjectDetail />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/imbarber-privacy-policy" element={<ImBarberPrivacyPolicy />} />
              <Route path="/tabletennis-privacy-policy" element={<TableTennisPrivacyPolicy />} />
              <Route path="/pickleball-privacy-policy" element={<ChampionsPrivacyPolicy g={PICKLEBALL} />} />
              <Route path="/tennis-privacy-policy" element={<ChampionsPrivacyPolicy g={TENNIS} />} />
              <Route path="/badminton-privacy-policy" element={<ChampionsPrivacyPolicy g={BADMINTON} />} />
              <Route path="/foosball-privacy-policy" element={<ChampionsPrivacyPolicy g={FOOSBALL} />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
