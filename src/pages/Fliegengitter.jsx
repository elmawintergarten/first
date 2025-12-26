import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Shield, Wind, Eye, Sparkles } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';

const features = [
  {
    icon: Shield,
    title: 'Zuverlässiger Schutz',
    description: 'Halten Sie Insekten zuverlässig draußen und genießen Sie frische Luft ohne Störungen.'
  },
  {
    icon: Wind,
    title: 'Optimale Luftzirkulation',
    description: 'Unsere Gewebe ermöglichen eine perfekte Luftzirkulation bei maximalem Schutz.'
  },
  {
    icon: Eye,
    title: 'Dezentes Design',
    description: 'Kaum sichtbar und doch hochwirksam – unsere Gitter fügen sich nahtlos ein.'
  },
  {
    icon: Sparkles,
    title: 'Pflegeleicht',
    description: 'Einfach zu reinigen und extrem langlebig – für viele Jahre Freude.'
  }
];

const products = [
  {
    title: 'Spannrahmen',
    description: 'Der Klassiker für Fenster – schnell montiert und leicht zu entfernen.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694af0b241460b5d5736113e/5710362d0_Flieg8.png'
  },
  {
    title: 'Drehrahmen',
    description: 'Ideal für Türen – öffnet wie eine normale Tür und schließt automatisch.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
  },
  {
    title: 'Schiebeanlagen',
    description: 'Perfekt für große Öffnungen und Terrassen – elegant und funktional.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
  },
  {
    title: 'Rollos',
    description: 'Platzsparend und praktisch – verschwindet bei Nichtgebrauch diskret.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
  }
];

export default function Fliegengitter() {
  return (
    <div>
      <PageHeader 
        title="Fliegengitter"
        subtitle="Genießen Sie frische Luft ohne lästige Insekten – mit maßgefertigten Fliegengittern"
        backgroundImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600"
      />

      {/* Introduction */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
              Insektenschutz
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-white mb-6 max-w-3xl mx-auto">
              Maßgefertigte Lösungen für <span className="font-bold">jedes Fenster und jede Tür</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Unsere Fliegengitter werden individuell für Sie angefertigt und passen perfekt 
              zu Ihren Fenstern und Türen. Hochwertige Materialien sorgen für Langlebigkeit 
              und zuverlässigen Schutz.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-[#0a0a0a] border border-white/5"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-[#c9a962]/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-[#c9a962]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
              Produktauswahl
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-white">
              Unsere <span className="font-bold">Lösungen</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden aspect-[3/4] mb-4">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${product.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{product.title}</h3>
                <p className="text-gray-400 text-sm">{product.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits List */}
      <section className="py-24 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
              Ihre <span className="font-bold">Vorteile</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Individuelle Maßanfertigung',
              'Schnelle und saubere Montage',
              'Verschiedene Rahmenfarben',
              'Hochwertige Gewebe',
              'Auch für Dachfenster',
              'Pollenschutz-Gewebe verfügbar',
              'Tierschutz-Gitter für Katzen',
              'Faire Preise'
            ].map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center gap-3 p-4 bg-[#0a0a0a] border border-white/5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#c9a962] flex-shrink-0" />
                <span className="text-gray-300">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Interesse geweckt?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Kontaktieren Sie uns für eine kostenlose Beratung und ein individuelles Angebot.
          </p>
          <Link to={createPageUrl('Kontakt')}>
            <Button className="bg-[#c9a962] hover:bg-[#b8984f] text-black px-8 py-6 text-lg font-medium rounded-none">
              Jetzt Kontakt aufnehmen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}