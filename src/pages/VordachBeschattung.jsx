import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import ImageGallery from '@/components/shared/ImageGallery';

const images = [
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/11a6b7f4f_WhatsAppImage2025-12-23at1747178.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/749606c93_WhatsAppImage2025-12-23at1747183.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/e1ee6451b_WhatsAppImage2025-12-23at174713.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/fe0c1f76e_WhatsAppImage2025-12-23at1747154.jpeg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/01bea5656_WhatsAppImage2025-12-23at1747155.jpeg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/68cd37d84_WhatsAppImage2025-12-23at1747174.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/c6433c233_WhatsAppImage2025-12-23at1747181.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/a2c914ac4_WhatsAppImage2025-12-23at1747182.jpg',
];

const vordachBenefits = [
  'Eleganter Wetterschutz',
  'Moderne Designs',
  'Hochwertige Materialien',
  'Individuelle Größen'
];

const beschattungBenefits = [
  'Sonnenschutz nach Maß',
  'Elektrische Steuerung',
  'UV-Schutz',
  'Verschiedene Stoffe'
];

export default function VordachBeschattung() {
  return (
    <div>
      <PageHeader 
        title="Vordach & Beschattung"
        subtitle="Stilvoller Schutz für Ihren Eingang und optimaler Sonnenschutz für Ihre Terrasse"
        backgroundImage={images[0]}
      />

      {/* Vordach Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
                Vordächer
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
                Der erste <span className="font-bold">Eindruck zählt</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Ein Vordach von ELMA DACH schützt nicht nur vor Regen und Schnee, sondern 
                verleiht Ihrem Eingangsbereich auch eine elegante Note. Unsere Vordächer 
                sind in verschiedenen Designs und Größen erhältlich.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {vordachBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#c9a962] flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-[4/3] bg-cover bg-center"
              style={{ backgroundImage: `url('${images[0]}')` }}
            />
          </div>
        </div>
      </section>

      {/* Beschattung Section */}
      <section className="py-24 bg-[#111111]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-[4/3] bg-cover bg-center order-2 lg:order-1"
              style={{ backgroundImage: `url('${images[3]}')` }}
            />

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
                Beschattung
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
                Optimaler <span className="font-bold">Sonnenschutz</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Unsere Beschattungssysteme bieten Ihnen perfekten Schutz vor zu starker 
                Sonneneinstrahlung. Ob Markisen, Unterglasmarkisen oder Sonnensegel – 
                wir finden die ideale Lösung für Ihre Terrasse.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {beschattungBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#c9a962] flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <Link to={createPageUrl('Kontakt')}>
                <Button className="bg-[#c9a962] hover:bg-[#b8984f] text-black px-8 py-6 text-lg font-medium rounded-none">
                  Kostenlose Beratung
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
              Referenzen
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-white">
              Unsere <span className="font-bold">Projekte</span>
            </h2>
          </motion.div>

          <ImageGallery images={images} columns={4} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#111111]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            Interesse geweckt?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Kontaktieren Sie uns für ein unverbindliches Beratungsgespräch.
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