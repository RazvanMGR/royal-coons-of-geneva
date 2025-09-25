import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useFemelles } from '@/hooks/useSanityData';
import { getImageUrl, getImageAlt } from '@/lib/sanity';
import { Femelle } from '@/types/sanity';

const Femelles = () => {
  const { data: femelles = [], isLoading, error } = useFemelles();
  return (
    <>
      <Helmet>
        <title>Les femelles — Royal Coons Geneva</title>
        <meta name="description" content="Découvrez nos femelles Maine Coon : portraits, pedigrees, tests de santé et informations sur leurs portées." />
      </Helmet>

      <div className="min-h-screen bg-amber-50 text-black">
        <Navbar />

        {/* Hero */}
        <section className="pt-24 pb-16 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-black mb-6">
              Les femelles
            </h1>
            <p className="text-lg text-black/80 max-w-3xl mx-auto leading-relaxed">
              Découvrez nos magnifiques femelles Maine Coon. Chacune d'entre elles apporte 
              ses qualités uniques à notre élevage.
            </p>
          </div>
        </section>

        {/* Grille des femelles */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {isLoading && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Chargement des femelles...</p>
              </div>
            )}
            
            {error && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Erreur lors du chargement des femelles.</p>
              </div>
            )}
            
            {!isLoading && !error && (
              <div className="flex flex-wrap justify-center gap-8">
                {femelles.map((femelle: Femelle) => {
                  return (
                  <div key={femelle._id} className="group w-80 max-w-sm">
                    <div className="aspect-[4/5] bg-black/10 backdrop-blur-sm border border-black/20 rounded-lg overflow-hidden mb-4 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300">
                      {femelle.photos && femelle.photos.length > 0 ? (
                        <img 
                          src={getImageUrl(femelle.photos[0], { width: 400, height: 500, quality: 80, format: 'webp' })}
                          alt={getImageAlt(femelle.photos[0])}
                          className="w-full h-full object-cover object-center"
                          onError={(e) => {
                            console.error(`Failed to load image for ${femelle.nom}`);
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-black/60 text-sm">Photo de {femelle.nom}</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-serif font-semibold text-black">
                        {femelle.nom}
                      </h3>
                      <p className="text-black/70">
                        {femelle.couleur} • Née le {new Date(femelle.dateNaissance).toLocaleDateString('fr-FR')}
                      </p>
                      <p className="text-black/60 text-sm">
                        {femelle.description}
                      </p>
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/50">Tests génétiques:</span>
                          <span className="text-black">
                            {femelle.tests.HCM ? 'HCM' : ''} 
                            {femelle.tests.PKD ? 'PKD' : ''} 
                            {femelle.tests.SMA ? 'SMA' : ''} 
                            {!femelle.tests.HCM && !femelle.tests.PKD && !femelle.tests.SMA ? 'Négatifs' : ''}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/50">Portées:</span>
                          <span className="text-black/60">
                            {femelle.portees ? `${femelle.portees.length} portées` : 'Aucune encore'}
                          </span>
                        </div>
                        {femelle.achievements && femelle.achievements.length > 0 && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-black/50">Récompenses:</span>
                            <span className="text-black">{femelle.achievements.length}</span>
                          </div>
                        )}
                      </div>
                      <button className="w-full mt-4 text-black/80 hover:text-black text-sm font-medium tracking-wider border-b border-black/30 hover:border-black transition-colors">
                        VOIR FICHE COMPLÈTE
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            )}
            
            {!isLoading && !error && femelles.length === 0 && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Aucune femelle disponible pour le moment.</p>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Femelles;
