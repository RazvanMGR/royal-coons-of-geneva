import { useAbout } from '@/hooks/useSanityData';
import { getImageUrl, getImageAlt } from '@/lib/sanity';
import { AboutSectionItem, AboutValue, AboutStat } from '@/types/sanity';

const AboutSection = () => {
  const { data: about, isLoading, error } = useAbout();

  if (isLoading) {
    return (
      <section id="a-propos" className="py-24 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-16">
            <p className="text-black/70 text-lg">Chargement de la section À propos...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error || !about) {
    return (
      <section id="a-propos" className="py-24 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-16">
            <h2 className="text-4xl font-serif font-bold text-black mb-8">À propos de l'élevage</h2>
            <p className="text-black/70 text-lg max-w-3xl mx-auto">
              Élevage familial de Maine Coon à Genève. Nous nous consacrons à la préservation 
              et à l'amélioration de cette race exceptionnelle avec passion et expertise.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const renderIcon = (icon: string) => {
    switch (icon) {
      case 'heart':
        return (
          <svg className="w-8 h-8 text-rust" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        );
      case 'star':
        return (
          <svg className="w-8 h-8 text-gold" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        );
      case 'shield':
        return (
          <svg className="w-8 h-8 text-sage" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
          </svg>
        );
      case 'hand':
        return (
          <svg className="w-8 h-8 text-terracotta" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2-7H3v2h16V4z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="a-propos" className="py-24 px-6 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">
            {about?.title || "À propos de l'élevage"}
          </h2>
          <p className="text-lg text-black/80 max-w-3xl mx-auto leading-relaxed">
            {about?.subtitle || "Situé au cœur de Genève, notre élevage familial se consacre à la préservation et à l'amélioration de la race Maine Coon avec passion et expertise."}
          </p>
        </div>

        {/* Sections dynamiques */}
        {about?.sections && about.sections.length > 0 && (
          <div className="space-y-24 mb-24">
            {about.sections.map((section: AboutSectionItem, index: number) => {
              // Alternance : gauche-droite-droite-gauche (0,1,2,3...)
              const isEven = index % 2 === 0;
              const isMultipleOf4 = index % 4 < 2;
              const shouldReverse = isEven ? !isMultipleOf4 : isMultipleOf4;
              
              return (
              <div key={section._key} className={`flex flex-col ${shouldReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-serif font-semibold text-black mb-6">
                    {section.title}
                  </h3>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-black/80 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  </div>
                </div>
                {(section.image || section.imageUrl) && (
                  <div className="flex-1">
                    <img
                      src={getImageUrl(section, { width: 600, height: 400, quality: 80, format: 'webp' })}
                      alt={getImageAlt(section)}
                      className="w-full h-80 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                )}
              </div>
              );
            })}
          </div>
        )}

        {/* Nos valeurs */}
        {about.values && about.values.length > 0 && (
          <div className="mb-24">
            <h3 className="text-3xl font-serif font-bold text-black text-center mb-12">
              Nos valeurs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {about.values.map((value: AboutValue) => (
                <div key={value._key} className="text-center">
                  <div className="flex justify-center mb-4">
                    {renderIcon(value.icon)}
                  </div>
                  <h4 className="text-xl font-serif font-semibold text-black mb-3">
                    {value.title}
                  </h4>
                  <p className="text-black/70 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Statistiques */}
        {about.stats && about.stats.length > 0 && (
          <div className="bg-black/5 backdrop-blur-sm border border-black/20 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {about.stats.map((stat: AboutStat) => (
                <div key={stat._key} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-black mb-2">
                    {stat.number}
                  </div>
                  <div className="text-black/80 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutSection;

