import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLitters } from '@/hooks/useSanityData';
import { urlForWithTransform } from '@/lib/sanity';
import { Litter } from '@/types/sanity';

const PorteesPrecedentes = () => {
  // Récupération des données depuis Sanity
  const { data: litters = [], isLoading, error } = useLitters();
  return (
    <>
      <Helmet>
        <title>Portées précédentes — Royal Coons Geneva</title>
        <meta name="description" content="Découvrez nos portées précédentes de Maine Coon. Photos, pedigrees et informations sur nos chatons élevés avec amour." />
      </Helmet>

      <div className="min-h-screen bg-amber-50 text-black">
        <Navbar />

        {/* Hero */}
        <section className="pt-24 pb-16 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-black mb-6">
              Portées précédentes
            </h1>
            <p className="text-lg text-black/80 max-w-3xl mx-auto leading-relaxed">
              Retrouvez l'histoire de nos portées passées, avec photos, pedigrees et informations 
              sur le développement de nos chatons.
            </p>
          </div>
        </section>

        {/* Filtres */}
        <section className="py-8 px-6 bg-amber-50 border-b border-black/20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-6 py-2 bg-rust text-black font-serif font-medium tracking-wider hover:bg-rust/90 transition-colors rounded-lg">
                Toutes les portées
              </button>
              <button className="px-6 py-2 border border-rust/30 text-black/80 hover:text-black hover:border-rust transition-colors rounded-lg">
                2024
              </button>
              <button className="px-6 py-2 border border-rust/30 text-black/80 hover:text-black hover:border-rust transition-colors rounded-lg">
                2023
              </button>
              <button className="px-6 py-2 border border-rust/30 text-black/80 hover:text-black hover:border-rust transition-colors rounded-lg">
                2022
              </button>
            </div>
          </div>
        </section>

        {/* Grille des portées */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {isLoading && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Chargement des portées...</p>
              </div>
            )}
            
            {error && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Erreur lors du chargement des portées.</p>
              </div>
            )}
            
            {!isLoading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {litters.map((litter: Litter) => (
                  <div key={litter._id} className="group">
                    <div className="aspect-[4/3] bg-black/10 backdrop-blur-sm border border-black/20 rounded-lg overflow-hidden mb-4 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300">
                      {litter.photos && litter.photos.length > 0 ? (
                        <img 
                          src={urlForWithTransform(litter.photos[0], { width: 400, height: 300, quality: 80, format: 'webp' })}
                          alt={litter.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-black/60 text-sm">Photo de la portée</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-serif font-semibold text-black">
                        {litter.name}
                      </h3>
                      <p className="text-black/80">
                        {new Date(litter.birthDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })} • {litter.kittens.length} chaton{litter.kittens.length > 1 ? 's' : ''}
                      </p>
                      <p className="text-black/70 text-sm">
                        {litter.description}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-black/60">
                          {litter.status === 'completed' ? 'Tous adoptés' : 
                           litter.status === 'active' ? 'En cours' : 'Archivée'}
                        </span>
                        <button className="text-black/80 hover:text-black text-sm font-medium tracking-wider border-b border-cream/30 hover:border-cream transition-colors">
                          VOIR DÉTAILS
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {!isLoading && !error && litters.length === 0 && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Aucune portée disponible pour le moment.</p>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default PorteesPrecedentes;
