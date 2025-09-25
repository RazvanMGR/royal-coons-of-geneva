import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { Mail } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto URL
    const mailtoUrl = `mailto:contact@royal-coons-geneva.ch?subject=Contact Royal Coons of Geneva&body=${encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <Seo 
        title="Contact | Royal Coons of Geneva"
        description="Contactez Royal Coons of Geneva pour toute question sur nos Maine Coons, notre élevage ou le processus d'adoption."
      />
      
      <div className="min-h-screen bg-amber-50 text-black">
        <Navbar onAdoptionClick={() => {}} />
        
        <main className="pt-24 pb-16">
          <div className="container">
            <div className="text-center mb-12">
              <h1 className="font-display text-4xl font-bold text-black mb-4">
                Contact
              </h1>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                Une question ? Un projet d'adoption ? Nous sommes là pour vous accompagner
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="bg-black/10 backdrop-blur-sm border border-black/20 rounded-lg p-8 shadow-sm">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 text-rust mb-4">
                    <Mail className="w-6 h-6" />
                    <span className="font-medium">contact@royal-coons-geneva.ch</span>
                  </div>
                  <p className="text-black/70">
                    Ou utilisez le formulaire ci-dessous pour nous envoyer un message
                  </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-black font-medium block">
                      Nom complet *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ink/20 rounded-lg focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/20"
                      placeholder="Votre nom"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-black font-medium block">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ink/20 rounded-lg focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/20"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-black font-medium block">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-ink/20 rounded-lg focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/20 min-h-[150px] resize-vertical"
                      placeholder="Votre message..."
                    />
                  </div>

                  <button 
                    type="submit"
                    className="btn-primary w-full"
                  >
                    Envoyer le message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Contact;