import { BREEDERS } from '@/data/cats';

export const BreedersGrid = () => {
  const queens = BREEDERS.filter(cat => cat.group === 'Queen');
  const kings = BREEDERS.filter(cat => cat.group === 'King');

  return (
    <div className="space-y-12">
      {/* Queens Section */}
      <div>
        <h2 className="font-display text-3xl font-bold text-ink mb-8 text-center">Nos Queens</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {queens.map((cat) => (
            <div key={cat.id} className="bg-cream/10 backdrop-blur-sm border border-rust/20 rounded-lg overflow-hidden shadow-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={cat.photos[0] || '/placeholder.svg'}
                  alt={`${cat.name} - Maine Coon ${cat.sex.toLowerCase()}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  {cat.tests.HCM && (
                    <span className="px-2 py-1 bg-rust/20 text-rust text-xs font-medium rounded-full border border-rust/30">
                      HCM -
                    </span>
                  )}
                  {cat.tests.PKD && (
                    <span className="px-2 py-1 bg-rust/20 text-rust text-xs font-medium rounded-full border border-rust/30">
                      PKD -
                    </span>
                  )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-ink mb-2">{cat.name}</h3>
                <p className="text-ink/60 text-sm mb-3">{cat.sex} • {cat.color}</p>
                <p className="text-ink/70 text-sm leading-relaxed">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kings Section */}
      <div>
        <h2 className="font-display text-3xl font-bold text-ink mb-8 text-center">Nos Kings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {kings.map((cat) => (
            <div key={cat.id} className="bg-cream/10 backdrop-blur-sm border border-rust/20 rounded-lg overflow-hidden shadow-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={cat.photos[0] || '/placeholder.svg'}
                  alt={`${cat.name} - Maine Coon ${cat.sex.toLowerCase()}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  {cat.tests.HCM && (
                    <span className="px-2 py-1 bg-rust/20 text-rust text-xs font-medium rounded-full border border-rust/30">
                      HCM -
                    </span>
                  )}
                  {cat.tests.PKD && (
                    <span className="px-2 py-1 bg-rust/20 text-rust text-xs font-medium rounded-full border border-rust/30">
                      PKD -
                    </span>
                  )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-ink mb-2">{cat.name}</h3>
                <p className="text-ink/60 text-sm mb-3">{cat.sex} • {cat.color}</p>
                <p className="text-ink/70 text-sm leading-relaxed">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};