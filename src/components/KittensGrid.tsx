import { useState } from 'react';
import { KITTENS } from '@/data/kittens';

interface KittensGridProps {
  kittens: typeof KITTENS;
  onAdoptionClick?: () => void;
  showFilters?: boolean;
}

const statusLabels = {
  disponible: 'Disponible',
  réservé: 'Réservé',
  adopté: 'Adopté',
};

export const KittensGrid = ({ kittens, onAdoptionClick, showFilters = false }: KittensGridProps) => {
  const [filter, setFilter] = useState<'all' | "disponible" | "réservé" | "adopté">('all');
  const [sortBy, setSortBy] = useState<'dob' | 'name'>('dob');

  const filteredKittens = kittens
    .filter(kitten => filter === 'all' || kitten.status === filter)
    .sort((a, b) => {
      if (sortBy === 'dob') {
        return new Date(b.dob).getTime() - new Date(a.dob).getTime();
      }
      return a.name.localeCompare(b.name);
    });

  const getAge = (dob: string) => {
    const birth = new Date(dob);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - birth.getTime());
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7));
    return diffWeeks < 52 ? `${diffWeeks} semaines` : `${Math.floor(diffWeeks / 52)} an(s)`;
  };

  return (
    <div className="space-y-8">
      {showFilters && (
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-ink text-cream' 
                  : 'border border-ink/20 text-ink hover:border-rust hover:text-rust'
              }`}
            >
              Tous ({kittens.length})
            </button>
            
            {(['disponible', 'réservé', 'adopté'] as const).map((status) => {
              const count = kittens.filter(k => k.status === status).length;
              return (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === status 
                      ? 'bg-ink text-cream' 
                      : 'border border-ink/20 text-ink hover:border-rust hover:text-rust'
                  }`}
                >
                  {statusLabels[status]} ({count})
                </button>
              );
            })}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-ink/70">Trier par:</span>
            <button
              onClick={() => setSortBy('dob')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                sortBy === 'dob' 
                  ? 'bg-ink text-cream' 
                  : 'border border-ink/20 text-ink hover:border-rust hover:text-rust'
              }`}
            >
              Âge
            </button>
            <button
              onClick={() => setSortBy('name')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                sortBy === 'name' 
                  ? 'bg-ink text-cream' 
                  : 'border border-ink/20 text-ink hover:border-rust hover:text-rust'
              }`}
            >
              Nom
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredKittens.map((kitten) => (
          <div key={kitten.id} className="bg-cream/10 backdrop-blur-sm border border-rust/20 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-[4/3] relative overflow-hidden">
              <img
                src={kitten.photos[0] || '/placeholder.svg'}
                alt={`${kitten.name} - Maine Coon ${kitten.sex.toLowerCase()}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  kitten.status === 'disponible'
                    ? 'bg-rust/10 text-rust border border-rust/20'
                    : 'bg-ink/10 text-ink/60 border border-ink/20'
                }`}>
                  {statusLabels[kitten.status]}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-1">
                    {kitten.name}
                  </h3>
                  <p className="text-ink/60 text-sm">
                    {kitten.sex} • {kitten.color}
                  </p>
                </div>

                <p className="text-ink/70 text-sm leading-relaxed line-clamp-2">
                  {kitten.description}
                </p>

                {onAdoptionClick && kitten.status !== 'adopté' && (
                  <div className="pt-2">
                    <button
                      onClick={onAdoptionClick}
                      className="btn-primary text-sm w-full"
                    >
                      Demander
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredKittens.length === 0 && (
        <div className="text-center py-12">
          <p className="text-ink/60 text-lg">
            Aucun chaton ne correspond aux critères sélectionnés.
          </p>
        </div>
      )}
    </div>
  );
};