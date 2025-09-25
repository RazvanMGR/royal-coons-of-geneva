import { Heart, Award, Shield } from 'lucide-react';

const sections = [
  {
    icon: Heart,
    title: 'Qui',
    content: 'Éleveurs passionnés de Maine Coons depuis plus de 10 ans, nous nous consacrons entièrement à cette race majestueuse. Notre amour pour ces géants doux guide chacune de nos décisions.',
  },
  {
    icon: Award,
    title: 'Quoi',
    content: 'Nous élevons des Maine Coons d\'exception, alliant beauté, santé et tempérament parfait. Chaque chaton bénéficie d\'une socialisation optimale et de soins vétérinaires rigoureux.',
  },
  {
    icon: Shield,
    title: 'Pourquoi',
    content: 'Notre engagement envers la transparence, les tests génétiques systématiques et l\'accompagnement personnalisé fait de nous un élevage de référence en Suisse.',
  },
];

export const WhoWhatWhy = () => {
  return (
    <section className="py-16 bg-cream">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div 
                key={section.title}
                className="text-center group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-rust/10 group-hover:bg-rust/20 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-rust" />
                </div>
                
                <h3 className="font-display text-2xl font-semibold text-ink mb-4">
                  {section.title}
                </h3>
                
                <p className="text-ink/70 leading-relaxed text-lg">
                  {section.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};