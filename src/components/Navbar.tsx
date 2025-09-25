import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isKittensOpen, setIsKittensOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
    setIsKittensOpen(false);
  };

  
  const goToHome = () => {
    navigate('/');
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  const goToAbout = () => {
    navigate('/');
    setTimeout(() => {
      scrollToSection('a-propos');
    }, 100);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={`hidden md:block relative z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-stone-50/90 backdrop-blur-sm shadow-lg' 
          : 'bg-stone-50'
      }`}>
        <div className="max-w-7xl mx-auto px-0 py-0 pb-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={goToHome}
              className="text-base font-montserrat font-medium tracking-wider text-black/90 hover:text-black transition-all duration-200 cursor-pointer relative group"
            >
              <span className="relative">
                ROYAL COONS OF GENEVA
                <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
              </span>
            </button>
            
            {/* Desktop Menu */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={goToAbout}
                className="text-base font-montserrat font-medium tracking-wider text-black/80 hover:text-black transition-all duration-200 relative group py-2 px-3"
              >
                <span className="relative">
                  À PROPOS
                  <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                </span>
              </button>
              
              <button 
                onClick={() => navigate('/actualites')}
                className="text-base font-montserrat font-medium tracking-wider text-black/80 hover:text-black transition-all duration-200 relative group py-2 px-3"
              >
                <span className="relative">
                  ACTUALITÉS
                  <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                </span>
              </button>
              
              {/* Les chatons dropdown */}
              <div className="relative group">
                <button 
                  onClick={() => setIsKittensOpen(!isKittensOpen)}
                  className="text-base font-montserrat font-medium tracking-wider text-black/80 hover:text-black transition-all duration-200 relative flex items-center py-2 px-3"
                >
                  <span className="relative">
                    LES CHATONS
                    <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                    <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  </span>
                  <svg className="ml-1 w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Dropdown Menu */}
                {isKittensOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-stone-50/95 backdrop-blur-sm border border-black/20 rounded-lg py-2 shadow-lg">
                    <button 
                      onClick={() => navigate('/chatons-disponibles')}
                      className="block w-full text-left px-4 py-2 text-sm font-montserrat text-black/80 hover:text-black hover:bg-black/5 transition-colors duration-200"
                    >
                      CHATONS DISPONIBLES
                    </button>
                    <button 
                      onClick={() => navigate('/portees-precedentes')}
                      className="block w-full text-left px-4 py-2 text-sm font-montserrat text-black/80 hover:text-black hover:bg-black/5 transition-colors duration-200"
                    >
                      PORTÉES PRÉCÉDENTES
                    </button>
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => navigate('/femelles')}
                className="text-base font-montserrat font-medium tracking-wider text-black/80 hover:text-black transition-all duration-200 relative group py-2 px-3"
              >
                <span className="relative">
                  LES FEMELLES
                  <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                </span>
              </button>
              
              <button 
                onClick={() => navigate('/males')}
                className="text-base font-montserrat font-medium tracking-wider text-black/80 hover:text-black transition-all duration-200 relative group py-2 px-3"
              >
                <span className="relative">
                  LES MÂLES
                  <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                </span>
              </button>
              
              <button 
                onClick={() => navigate('/contact')}
                className="text-base font-montserrat font-medium tracking-wider text-black/80 hover:text-black transition-all duration-200 relative group py-2 px-3"
              >
                <span className="relative">
                  CONTACT
                  <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className={`md:hidden relative z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-stone-50/90 backdrop-blur-sm shadow-lg' 
          : 'bg-stone-50'
      }`}>
        <div className="px-0 py-0 pb-4 flex items-center justify-between">
          <button 
            className="text-black/80 hover:text-black transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="text-sm font-serif font-medium tracking-wider text-black/90 hover:text-black transition-all duration-200 cursor-pointer relative group"
          >
            <span className="relative">
              Royal Coons
              <span className="absolute -top-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
              <span className="absolute -bottom-1 left-0 w-full h-px bg-black/60 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
            </span>
          </button>
          
          <div className="w-6"></div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-black/20 shadow-lg">
            <div className="px-6 py-4 space-y-4">
              <button 
                onClick={goToAbout}
                className="block w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
              >
                A propos de l'élevage
              </button>
              
              <button 
                onClick={() => navigate('/actualites')}
                className="block w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
              >
                Actualités
              </button>
              
              <button 
                onClick={() => navigate('/femelles')}
                className="block w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
              >
                Les femelles
              </button>
              
              <button 
                onClick={() => navigate('/males')}
                className="block w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
              >
                Les mâles
              </button>
              
              {/* Mobile Les chatons accordion */}
              <div>
                <button 
                  onClick={() => setIsKittensOpen(!isKittensOpen)}
                  className="flex items-center justify-between w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
                >
                  Les chatons
                  <svg className={`w-4 h-4 transition-transform duration-200 ${isKittensOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isKittensOpen && (
                  <div className="mt-2 ml-4 space-y-2">
                    <button 
                      onClick={() => navigate('/chatons-disponibles')}
                      className="block w-full text-left text-sm font-serif text-black/60 hover:text-black transition-colors duration-200"
                    >
                      Chatons disponibles
                    </button>
                    <button 
                      onClick={() => navigate('/portees-precedentes')}
                      className="block w-full text-left text-sm font-serif text-black/60 hover:text-black transition-colors duration-200"
                    >
                      Portées précédentes
                    </button>
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => navigate('/contact')}
                className="block w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
              >
                Contact
              </button>
              
              <button 
                onClick={() => scrollToSection('regles')}
                className="block w-full text-left text-sm font-serif text-black/80 hover:text-black transition-colors duration-200"
              >
                Règles
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;