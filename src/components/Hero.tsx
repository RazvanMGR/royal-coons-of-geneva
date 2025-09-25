import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const rotatingWords = ['Sereinement', 'Sainement', 'Responsablement', 'Avec amour'];

export const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 1600);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-cream to-sage/20">
      <div className="container text-center px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main headline with rotating words */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-ink mb-6 leading-tight">
            Élevés{' '}
            <span className="relative inline-block h-[1.2em] overflow-hidden">
              <span 
                className="absolute inset-0 transition-all duration-700 ease-in-out text-rust"
                style={{
                  transform: `translateY(${currentWordIndex * -100}%)`,
                }}
              >
                {rotatingWords.map((word, index) => (
                  <span 
                    key={word}
                    className="block h-full flex items-center justify-center"
                    style={{ 
                      opacity: index === currentWordIndex ? 1 : 0.3,
                      transform: index === currentWordIndex ? 'scale(1)' : 'scale(0.95)'
                    }}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-ink/80 mb-8 leading-relaxed">
            Maine Coons d'exception — santé, tempérament, beauté.
          </p>

          {/* Call to action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/chatons"
              className="btn-primary"
            >
              Voir les chatons
            </Link>
            
            <Link 
              to="/adoption"
              className="btn-ghost"
            >
              Processus d'adoption
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-ink/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-ink/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};