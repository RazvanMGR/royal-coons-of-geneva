import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useMales } from '@/hooks/useSanityData';
import { getImageUrl, getImageAlt } from '@/lib/sanity';
import { Male } from '@/types/sanity';

const Males = () => {
  // Récupération des données depuis Sanity
  const { data: males = [], isLoading, error } = useMales();
  return (
    <>
      <Helmet>
        <title>Les mâles — Royal Coons Geneva</title>
        <meta name="description" content="Découvrez nos mâles Maine Coon : portraits, pedigrees, tests de santé et informations sur leurs descendants." />
      </Helmet>

      <div className="min-h-screen bg-amber-50 text-black">
        <Navbar />

        {/* Hero */}
        <section className="pt-24 pb-16 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-black mb-6">
              Les mâles
            </h1>
            <p className="text-lg text-black/80 max-w-3xl mx-auto leading-relaxed">
              Découvrez nos magnifiques mâles Maine Coon. Chacun d'entre eux apporte 
              ses qualités uniques à notre élevage.
            </p>
          </div>
        </section>

        {/* Grille des mâles */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {isLoading && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Chargement des mâles...</p>
              </div>
            )}
            
            {error && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Erreur lors du chargement des mâles.</p>
              </div>
            )}
            
            {!isLoading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {males.map((male: Male) => (
                  <div key={male._id} className="group">
                    <div className="aspect-[4/5] bg-black/10 backdrop-blur-sm border border-black/20 rounded-lg overflow-hidden mb-4 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300">
                      {male.photos && male.photos.length > 0 ? (
                        <img 
                          src={urlForWithTransform(male.photos[0], { width: 400, height: 500, quality: 80, format: 'webp' })}
                          alt={`${male.nom} - Mâle Maine Coon`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-black/60 text-sm">Photo de {male.nom}</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-serif font-semibold text-black">
                        {male.nom}
                      </h3>
                      <p className="text-black/70">
                        {male.couleur} • Né le {new Date(male.dateNaissance).toLocaleDateString('fr-FR')}
                      </p>
                      <p className="text-black/60 text-sm">
                        {male.description}
                      </p>
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/50">Tests génétiques:</span>
                          <span className="text-rust">
                            {male.tests.HCM ? 'HCM' : ''} 
                            {male.tests.PKD ? 'PKD' : ''} 
                            {male.tests.SMA ? 'SMA' : ''} 
                            {!male.tests.HCM && !male.tests.PKD && !male.tests.SMA ? 'Négatifs' : ''}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/50">Descendants:</span>
                          <span className="text-black/60">
                            {male.portees ? `${male.portees.length} portées` : 'Aucun encore'}
                          </span>
                        </div>
                        {male.achievements && male.achievements.length > 0 && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-black/50">Récompenses:</span>
                            <span className="text-gold">{male.achievements.length}</span>
                          </div>
                        )}
                      </div>
                      <button className="w-full mt-4 text-black/80 hover:text-black text-sm font-medium tracking-wider border-b border-cream/30 hover:border-cream transition-colors">
                        VOIR FICHE COMPLÈTE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {!isLoading && !error && males.length === 0 && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Aucun mâle disponible pour le moment.</p>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Males;
