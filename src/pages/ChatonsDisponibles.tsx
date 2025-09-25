import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import { useAvailableKittens } from '@/hooks/useSanityData';
import { getImageUrl, getImageAlt } from '@/lib/sanity';
import { Kitten } from '@/types/sanity';

const ChatonsDisponibles = () => {
  const [filters, setFilters] = useState({
    status: 'all',
    sexe: 'all',
    couleur: 'all'
  });

  // Récupération des données depuis Sanity
  const { data: chatons = [], isLoading, error } = useAvailableKittens();

  const filteredChatons = chatons.filter((kitten: Kitten) => {
    if (filters.status !== 'all' && kitten.status !== filters.status) return false;
    if (filters.sexe !== 'all' && kitten.sex !== filters.sexe) return false;
    if (filters.couleur !== 'all' && !kitten.color.toLowerCase().includes(filters.couleur.toLowerCase())) return false;
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Chatons disponibles - Royal Coons Geneva</title>
        <meta name="description" content="Découvrez nos chatons Maine Coon disponibles à l'adoption. Sélectionnés pour leur santé, leur tempérament et leur beauté." />
      </Helmet>

      <div className="min-h-screen bg-amber-50 text-black">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-24 pb-16 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-black mb-6">
              Chatons disponibles
            </h1>
            <p className="text-lg text-black/80 max-w-3xl mx-auto leading-relaxed">
              Découvrez nos chatons Maine Coon sélectionnés pour leur santé, leur tempérament et leur beauté exceptionnelle.
            </p>
          </div>
        </section>

        {/* Filtres */}
        <section className="py-8 bg-amber-50 border-b border-black/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-lg font-semibold text-black">Filtres</h2>
              <div className="flex flex-wrap gap-4">
                {/* Statut */}
                <select 
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                  className="bg-terracotta/20 border border-rust/30 rounded-lg px-4 py-2 text-black focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="Disponible">Disponible</option>
                  <option value="Réservé">Réservé</option>
                  <option value="Option">Option</option>
                </select>

                {/* Sexe */}
                <select 
                  value={filters.sexe}
                  onChange={(e) => setFilters({...filters, sexe: e.target.value})}
                  className="bg-terracotta/20 border border-rust/30 rounded-lg px-4 py-2 text-black focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="all">Tous les sexes</option>
                  <option value="Mâle">Mâle</option>
                  <option value="Femelle">Femelle</option>
                </select>

                {/* Couleur */}
                <select 
                  value={filters.couleur}
                  onChange={(e) => setFilters({...filters, couleur: e.target.value})}
                  className="bg-terracotta/20 border border-rust/30 rounded-lg px-4 py-2 text-black focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="all">Toutes les couleurs</option>
                  <option value="brown">Brown Tabby</option>
                  <option value="black">Black Smoke</option>
                  <option value="silver">Silver Tabby</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Grille des chatons */}
        <section className="py-16 gradient-soft">
          <div className="max-w-7xl mx-auto px-6">
            {isLoading && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Chargement des chatons...</p>
              </div>
            )}
            
            {error && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Erreur lors du chargement des chatons.</p>
              </div>
            )}
            
            {!isLoading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredChatons.map((kitten: Kitten) => (
                  <div key={kitten._id} className="bg-black/10 backdrop-blur-sm border border-black/20 rounded-lg overflow-hidden hover:transform hover:-translate-y-2 transition-transform duration-300">
                    {/* Photo */}
                    <div className="aspect-square bg-terracotta/20 flex items-center justify-center overflow-hidden">
                      {kitten.photos && kitten.photos.length > 0 ? (
                        <img 
                          src={getImageUrl(kitten.photos[0], { width: 400, height: 400, quality: 80, format: 'webp' })}
                          alt={getImageAlt(kitten.photos[0])}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-black/60 text-sm">Photo du chaton</span>
                      )}
                    </div>
                    
                    {/* Contenu */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-serif text-xl font-semibold text-black">{kitten.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          kitten.status === 'disponible' ? 'bg-rust/20 text-rust border border-rust/30' :
                          kitten.status === 'réservé' ? 'bg-gold/20 text-gold border border-gold/30' :
                          'bg-sage/20 text-sage border border-sage/30'
                        }`}>
                          {kitten.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-black/80 text-sm mb-4">
                        <p><span className="font-medium">Sexe:</span> {kitten.sex}</p>
                        <p><span className="font-medium">Couleur:</span> {kitten.color}</p>
                        <p><span className="font-medium">Né le:</span> {new Date(kitten.birthDate).toLocaleDateString('fr-FR')}</p>
                        <p><span className="font-medium">Prix:</span> {kitten.price} CHF</p>
                      </div>
                      
                      <p className="text-black/70 text-sm mb-6 leading-relaxed">
                        {kitten.description}
                      </p>
                      
                      <button className="w-full bg-rust text-black py-3 font-serif font-semibold tracking-wider hover:bg-rust/90 transition-colors rounded-lg">
                        Demander des infos
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {!isLoading && !error && filteredChatons.length === 0 && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Aucun chaton ne correspond à vos critères.</p>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 bg-amber-50 border-t border-black/20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="text-black/80 text-sm mb-4">
              © 2024 Royal Coons Geneva. Tous droits réservés.
            </div>
            <div className="text-black/60 text-xs">
              Élevage familial de Maine Coon à Genève
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ChatonsDisponibles;
