import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AboutSection from '@/components/AboutSection';

const Index = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isPosterLoaded, setIsPosterLoaded] = useState(false);

  const heroVideos = [
    '/hero1-balanced.mp4',
    '/hero2-balanced.mp4',
    '/hero3-balanced.mp4',
    '/hero4-balanced.mp4',
    '/hero5-balanced.mp4',
    '/hero6.mp4',
    '/hero7.mp4',
    '/hero8.mp4',
    '/hero9.mp4'
  ];

  useEffect(() => {
    // Check if poster exists
    const img = new Image();
    img.src = '/hero-poster.jpg';
    img.onload = () => setIsPosterLoaded(true);
    img.onerror = () => setIsPosterLoaded(false);

    // Load first video
    const loadVideo = (videoSrc) => {
      const video = document.createElement('video');
      video.src = videoSrc;
      video.addEventListener('loadeddata', () => setIsVideoLoaded(true));
      video.addEventListener('error', () => setIsVideoLoaded(false));
    };

    loadVideo(heroVideos[currentVideoIndex]);
  }, [currentVideoIndex]);

  // Handle video end to go to next video
  const handleVideoEnd = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % heroVideos.length);
    setIsVideoLoaded(false);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Royal Coons Geneva — Élevage de Maine Coon</title>
        <meta name="description" content="Élevage familial de Maine Coon à Genève. Santé, tempérament et socialisation exceptionnels. Chatons disponibles avec pedigree et tests génétiques." />
        
        {/* JSON-LD LocalBusiness */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Royal Coons Geneva",
            "description": "Élevage familial de Maine Coon à Genève",
            "areaServed": "Genève, Suisse",
            "email": "contact@royalcoons.ch",
            "telephone": "+41 XX XXX XX XX"
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-stone-50 text-black">
        {/* Header avec Logo et Navbar */}
        <header className="relative z-50 bg-stone-50">
          {/* Logo */}
          <div className="flex justify-center pt-0 pb-4">
            <img 
              src="/faviconRCG.PNG" 
              alt="Royal Coons Geneva" 
              className="h-40 w-auto object-contain"
            />
          </div>
          
          {/* Navbar */}
          <Navbar />
        </header>

        {/* Hero Section */}
        <section className="relative h-[70vh] w-full overflow-hidden bg-stone-50 -mt-4">
          {/* Background Media - Pas full écran */}
          <div className="absolute inset-0 w-full h-full flex justify-center items-center">
            {isVideoLoaded ? (
              <video
                key={currentVideoIndex}
                className="max-w-full max-h-full shadow-2xl"
                autoPlay
                muted
                playsInline
                preload="metadata"
                onEnded={handleVideoEnd}
                aria-hidden="true"
              >
                  <source src={heroVideos[currentVideoIndex]} type="video/mp4" />
                </video>
              ) : isPosterLoaded ? (
                <img
                  src="/hero-poster.jpg"
                  alt=""
                  className="max-w-full max-h-full shadow-2xl"
                  aria-hidden="true"
                />
              ) : (
                <div className="w-4/5 h-4/5 bg-gradient-to-br from-amber-100 to-orange-200 shadow-2xl" />
              )}
          </div>


        </section>

        {/* À propos - Section dynamique depuis Sanity */}
        <AboutSection />

        <Footer />
      </div>
    </>
  );
};

export default Index;