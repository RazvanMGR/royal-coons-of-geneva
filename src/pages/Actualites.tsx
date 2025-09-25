import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useActualites } from '@/hooks/useSanityData';
import { urlForWithTransform } from '@/lib/sanity';
import { Actualites as ActualitesType } from '@/types/sanity';

const Actualites = () => {
  // Récupération des données depuis Sanity
  const { data: actualites = [], isLoading, error } = useActualites();
  return (
    <>
      <Helmet>
        <title>Actualités — Royal Coons Geneva</title>
        <meta name="description" content="Découvrez les dernières actualités de notre élevage : annonces de portées, concours, résultats de santé et coulisses." />
      </Helmet>

      <div className="min-h-screen bg-amber-50 text-black">
        <Navbar />

        {/* Hero */}
        <section className="pt-24 pb-16 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-black mb-6">
              Actualités
            </h1>
            <p className="text-lg text-black/80 max-w-3xl mx-auto leading-relaxed">
              Suivez l'actualité de notre élevage : nouvelles portées, concours, 
              résultats de santé et moments de vie avec nos Maine Coons.
            </p>
          </div>
        </section>

        {/* Articles */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            {isLoading && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Chargement des actualités...</p>
              </div>
            )}
            
            {error && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Erreur lors du chargement des actualités.</p>
              </div>
            )}
            
            {!isLoading && !error && (
              <div className="space-y-12">
                {actualites.map((article: ActualitesType, index: number) => (
                  <article key={article._id} className={`${index < actualites.length - 1 ? 'border-b border-cream/20 pb-12' : ''}`}>
                    <div className="grid md:grid-cols-3 gap-8">
                      <div className="md:col-span-1">
                        {article.featuredImage ? (
                          <img 
                            src={urlForWithTransform(article.featuredImage, { width: 400, height: 300, quality: 80, format: 'webp' })}
                            alt={article.title}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-48 bg-black/10 rounded-lg flex items-center justify-center">
                            <span className="text-black/60 text-sm">Image de l'article</span>
                          </div>
                        )}
                      </div>
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center gap-4 text-sm text-black/60">
                          <span>{new Date(article.publishedAt).toLocaleDateString('fr-FR')}</span>
                          {article.tags && article.tags.length > 0 && (
                            <>
                              <span>•</span>
                              <span>{article.tags[0]}</span>
                            </>
                          )}
                        </div>
                        <h2 className="text-2xl font-serif font-semibold text-black">
                          {article.title}
                        </h2>
                        <p className="text-black/80 leading-relaxed">
                          {article.excerpt || article.description}
                        </p>
                        <button className="text-black/80 hover:text-black font-medium tracking-wider border-b border-cream/30 hover:border-cream transition-colors">
                          Lire la suite
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
            
            {!isLoading && !error && actualites.length === 0 && (
              <div className="text-center py-16">
                <p className="text-black/70 text-lg">Aucune actualité disponible pour le moment.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-16">
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 border border-cream/30 text-black/60 hover:text-black hover:border-cream transition-colors">
                Précédent
              </button>
              <button className="px-4 py-2 bg-cream text-black font-serif font-medium">
                1
              </button>
              <button className="px-4 py-2 border border-cream/30 text-black/60 hover:text-black hover:border-cream transition-colors">
                2
              </button>
              <button className="px-4 py-2 border border-cream/30 text-black/60 hover:text-black hover:border-cream transition-colors">
                3
              </button>
              <button className="px-4 py-2 border border-cream/30 text-black/60 hover:text-black hover:border-cream transition-colors">
                Suivant
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Actualites;
