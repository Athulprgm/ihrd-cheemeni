import React, { useState, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import AboutPreview from './components/AboutPreview';
import Testimonials from './components/Testimonials';
import ImageGallery from './components/ImageGallery';
import CTA from './components/CTA';
import Footer from './components/Footer';

// Dynamic imports for performance optimization
const AboutUs = lazy(() => import('./pages/AboutUs'));
const Academics = lazy(() => import('./pages/Academics'));
const Admission = lazy(() => import('./pages/Admission'));
const NIRF = lazy(() => import('./pages/NIRF'));
const IQAC = lazy(() => import('./pages/IQAC'));
const StudentSupport = lazy(() => import('./pages/StudentSupport'));
const Contact = lazy(() => import('./pages/Contact'));

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderContent = () => {
    switch(currentView) {
      case 'college': return <AboutUs />;
      case 'academics': return <Academics />;
      case 'admission': return <Admission />;
      case 'iqac': return <IQAC />;
      case 'support': return <StudentSupport />;
      case 'contact': return <Contact />;
      case 'nirf': return <NIRF />;
      default:
        return (
          <main>
            <Hero onNavigate={setCurrentView} />
            <Stats />
            <AboutPreview onLearnMore={() => setCurrentView('college')} />
            <ImageGallery />
            <Testimonials />
            <CTA onNavigate={setCurrentView} />
          </main>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onNavigate={setCurrentView} currentView={currentView} />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#001736]">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        {renderContent()}
      </Suspense>
      <Footer onNavigate={setCurrentView} />
    </div>
  );
}

export default App;

