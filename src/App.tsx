import { Scale, Shield, Briefcase, Phone, Mail, MapPin, ArrowRight, Building2, Users } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1a237e] rounded-lg flex items-center justify-center">
              <Scale className="w-5 h-5 text-[#ffd700]" />
            </div>
            <h1 className="text-xl font-serif font-bold text-[#1a237e] tracking-tight">Jurislex</h1>
          </div>
          <nav className="hidden md:flex gap-12">
            <a href="#expertise" className="text-gray-600 hover:text-[#1a237e] transition-colors font-medium text-sm">
              Expertise
            </a>
            <a href="#apropos" className="text-gray-600 hover:text-[#1a237e] transition-colors font-medium text-sm">
              À Propos
            </a>
            <a href="#contact" className="text-gray-600 hover:text-[#1a237e] transition-colors font-medium text-sm">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-40 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#ffd700]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1a237e]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30">
            <div className="w-2 h-2 bg-[#ffd700] rounded-full"></div>
            <span className="text-sm font-medium text-[#1a237e]">Cabinet de Conseil Juridique Technologique</span>
          </div>

          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-[#1a237e] mb-8 leading-tight tracking-tight">
            Le Droit au service de votre <span className="text-[#ffd700]">Innovation</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-12 leading-relaxed">
            Accompagnement juridique d'exception pour les entreprises technologiques. Nous transformons les enjeux complexes en opportunités stratégiques.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <button className="group bg-[#1a237e] text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#0f1354] transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#1a237e]/20">
              Consulter nos experts
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group text-[#1a237e] font-semibold flex items-center gap-2 px-8 py-4 hover:text-[#ffd700] transition-colors">
              En savoir plus
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-20 pt-20 border-t border-gray-200">
            <div className="text-center">
              <p className="text-4xl font-serif font-bold text-[#1a237e] mb-2">100+</p>
              <p className="text-gray-600 text-sm font-medium">Clients satisfaits</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-serif font-bold text-[#1a237e] mb-2">15+</p>
              <p className="text-gray-600 text-sm font-medium">Années d'expertise</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-serif font-bold text-[#1a237e] mb-2">50M€</p>
              <p className="text-gray-600 text-sm font-medium">En transactions conseillées</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-20">
            <p className="text-[#ffd700] font-semibold text-sm uppercase tracking-widest mb-4">Notre Expertise</p>
            <h3 className="text-5xl md:text-6xl font-serif font-bold text-[#1a237e] leading-tight">
              Trois domaines d'excellence au cœur de votre succès
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#ffd700] transition-all duration-500 hover:shadow-2xl hover:shadow-[#ffd700]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ffd700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="p-8 relative z-10">
                <div className="w-14 h-14 bg-[#1a237e] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#ffd700] transition-colors duration-300">
                  <Shield className="w-7 h-7 text-[#ffd700] group-hover:text-[#1a237e] transition-colors" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-[#1a237e] mb-4">
                  Propriété Intellectuelle
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Protection stratégique de vos innovations, brevets, marques et droits d'auteur. Nous défendons votre patrimoine immatériel avec rigueur dans l'écosystème technologique.
                </p>
                <a href="#" className="text-[#1a237e] font-semibold text-sm flex items-center gap-2 group/link hover:text-[#ffd700] transition-colors">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#ffd700] transition-all duration-500 hover:shadow-2xl hover:shadow-[#ffd700]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ffd700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="p-8 relative z-10">
                <div className="w-14 h-14 bg-[#1a237e] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#ffd700] transition-colors duration-300">
                  <Scale className="w-7 h-7 text-[#ffd700] group-hover:text-[#1a237e] transition-colors" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-[#1a237e] mb-4">
                  Protection des Données
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Conformité RGPD et réglementation internationale sur la protection des données. Sécurisez vos processus et rassurez vos clients.
                </p>
                <a href="#" className="text-[#1a237e] font-semibold text-sm flex items-center gap-2 group/link hover:text-[#ffd700] transition-colors">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#ffd700] transition-all duration-500 hover:shadow-2xl hover:shadow-[#ffd700]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ffd700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="p-8 relative z-10">
                <div className="w-14 h-14 bg-[#1a237e] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#ffd700] transition-colors duration-300">
                  <Briefcase className="w-7 h-7 text-[#ffd700] group-hover:text-[#1a237e] transition-colors" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-[#1a237e] mb-4">
                  Droit des Sociétés
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Structuration juridique, levées de fonds, contrats commerciaux et gouvernance. Nous accompagnons votre croissance stratégiquement.
                </p>
                <a href="#" className="text-[#1a237e] font-semibold text-sm flex items-center gap-2 group/link hover:text-[#ffd700] transition-colors">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#ffd700] font-semibold text-sm uppercase tracking-widest mb-4">À Propos</p>
              <h3 className="text-5xl md:text-6xl font-serif font-bold text-[#1a237e] mb-8 leading-tight">
                Excellence juridique et innovation technologique
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Depuis plus de 15 ans, Cabinet Jurislex guide les entreprises technologiques à travers les complexités du droit français et international. Notre approche combinée d'expertise juridique profonde et de compréhension technologique stratégique nous distingue.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Nos avocats travaillent étroitement avec les fondateurs, directeurs généraux et directeurs financiers pour transformer les défis juridiques en opportunités de croissance.
              </p>
              <div className="flex gap-8">
                <div>
                  <p className="text-3xl font-serif font-bold text-[#1a237e] mb-2">100+</p>
                  <p className="text-gray-600 text-sm">Entreprises accompagnées</p>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-[#1a237e] mb-2">50M€</p>
                  <p className="text-gray-600 text-sm">Transactions conseillées</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-[#1a237e]/10 to-[#ffd700]/10 rounded-xl p-8 border border-[#ffd700]/20">
                <Users className="w-8 h-8 text-[#1a237e] mb-4" />
                <p className="text-sm font-semibold text-gray-700 mb-2">Équipe Experte</p>
                <p className="text-xs text-gray-600">Avocats spécialisés en droit tech</p>
              </div>
              <div className="bg-gradient-to-br from-[#1a237e]/10 to-[#ffd700]/10 rounded-xl p-8 border border-[#ffd700]/20">
                <Building2 className="w-8 h-8 text-[#1a237e] mb-4" />
                <p className="text-sm font-semibold text-gray-700 mb-2">Présence Parisienne</p>
                <p className="text-xs text-gray-600">Bureau à Avenue Montaigne</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-[#1a237e] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffd700] rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Prêt à sécuriser votre avenir juridique?
          </h3>
          <p className="text-xl text-gray-300 mb-10">
            Contactez-nous pour une consultation initiale gratuite avec l'un de nos experts.
          </p>
          <button className="bg-[#ffd700] text-[#1a237e] px-10 py-4 rounded-lg font-semibold flex items-center gap-2 mx-auto hover:bg-[#ffed4e] transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#ffd700]/50 group">
            Prendre rendez-vous
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#ffd700] rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-[#1a237e]" />
                </div>
                <h5 className="font-serif font-bold text-lg">Jurislex</h5>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                Votre partenaire de confiance pour l'innovation juridique technologique.
              </p>
            </div>

            <div>
              <h6 className="font-semibold mb-4 text-[#ffd700]">Liens Rapides</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#expertise" className="text-gray-400 hover:text-white transition-colors">Expertise</a></li>
                <li><a href="#apropos" className="text-gray-400 hover:text-white transition-colors">À Propos</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h6 className="font-semibold mb-4 text-[#ffd700]">Contact</h6>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#ffd700]" />
                  <span className="text-gray-400">+33 1 42 68 90 00</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#ffd700]" />
                  <span className="text-gray-400">contact@jurislex.fr</span>
                </div>
              </div>
            </div>

            <div>
              <h6 className="font-semibold mb-4 text-[#ffd700]">Localisation</h6>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-[#ffd700] mt-1 flex-shrink-0" />
                <address className="not-italic text-gray-400 leading-relaxed">
                  15 Avenue Montaigne<br />
                  75008 Paris<br />
                  France
                </address>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <p>&copy; 2025 Cabinet Jurislex. Tous droits réservés.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
                <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
