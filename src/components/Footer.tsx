const Footer = () => {
  return (
    <footer className="bg-stone-50 border-t border-black/20 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-serif font-semibold text-black mb-4">
              Royal Coons Geneva
            </h3>
            <p className="text-black/80 leading-relaxed mb-6">
              Élevage familial de Maine Coon à Genève. Nous nous consacrons à la préservation 
              et à l'amélioration de cette race exceptionnelle avec passion et expertise.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/royalcoonsgeneva" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-black/60 hover:text-black transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="mailto:contact@royalcoons.ch" 
                className="text-black/60 hover:text-black transition-colors"
                aria-label="Email"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-black mb-4">
              Liens rapides
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-black/80 hover:text-black transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="/chatons-disponibles" className="text-black/80 hover:text-black transition-colors">
                  Chatons disponibles
                </a>
              </li>
              <li>
                <a href="/femelles" className="text-black/80 hover:text-black transition-colors">
                  Les femelles
                </a>
              </li>
              <li>
                <a href="/males" className="text-black/80 hover:text-black transition-colors">
                  Les mâles
                </a>
              </li>
              <li>
                <a href="/actualites" className="text-black/80 hover:text-black transition-colors">
                  Actualités
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold text-black mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-black/80">
              <p>Genève, Suisse</p>
              <p>
                <a href="mailto:contact@royalcoons.ch" className="hover:text-black transition-colors">
                  contact@royalcoons.ch
                </a>
              </p>
              <p>
                <a href="tel:+41XXXXXXXXX" className="hover:text-black transition-colors">
                  +41 XX XXX XX XX
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Logos partenaires */}
        <div className="mt-12 pt-8 border-t border-black/20">
          <h4 className="text-lg font-serif font-semibold text-black mb-6 text-center">
            Nos partenaires
          </h4>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="w-24 h-12 bg-black/10 backdrop-blur-sm border border-black/20 rounded flex items-center justify-center">
            </div>
            <div className="w-24 h-12 bg-black/10 backdrop-blur-sm border border-black/20 rounded flex items-center justify-center">
            </div>
            <div className="w-24 h-12 bg-black/10 backdrop-blur-sm border border-black/20 rounded flex items-center justify-center">
            </div>
            <div className="w-24 h-12 bg-black/10 backdrop-blur-sm border border-black/20 rounded flex items-center justify-center">
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-black/20 text-center text-black/60 text-sm">
          <p>&copy; 2025 Royal Coons Geneva. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;