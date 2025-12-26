import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import ImageGallery from '@/components/shared/ImageGallery';

const images = [
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/4e6dcb6ae_WhatsAppImage2025-12-23at174711.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/9ca0fe523_WhatsAppImage2025-12-23at1747121.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/434b610da_WhatsAppImage2025-12-23at174712.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/8bd11d96b_WhatsAppImage2025-12-23at1747135.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/a69d6ead1_WhatsAppImage2025-12-23at1747143.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/6be9af69f_WhatsAppImage2025-12-23at1747191.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/3fc709901_WhatsAppImage2025-12-23at1747192.jpg',
];

const benefits = [
  'Ganzjährig nutzbar',
  'Hochwertige Glas-Elemente',
  'Schiebetüren für Flexibilität',
  'Wind- und Wetterschutz',
  'Wertsteigerung Ihrer Immobilie',
  'Individuelle Gestaltung'
];

export default function Kaltwintergarten() {
  return (
    <div>
      <PageHeader 
        title="Kaltwintergarten"
        subtitle="Erweitern Sie Ihren Wohnraum und genießen Sie die Natur das ganze Jahr"
        backgroundImage={images[0]}
      />

      {/* Introduction */}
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
                Mehr Wohnraum
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
                Der perfekte <span className="font-bold">Übergang</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Ein Kaltwintergarten von ELMA DACH verbindet Ihr Zuhause elegant mit dem 
                Garten und schafft einen geschützten Raum für gemütliche Stunden. Die 
                flexiblen Glas-Schiebetüren ermöglichen es Ihnen, den Raum je nach Wetter 
                zu öffnen oder zu schließen.
              </p>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Unsere Kaltwintergärten sind nicht nur funktional, sondern auch ein 
                architektonisches Highlight, das den Wert Ihrer Immobilie steigert.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {benefits.map((benefit, index) => (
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

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-[4/3] bg-cover bg-center"
              style={{ backgroundImage: `url('${images[1]}')` }}
            />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-[#111111]">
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

          <ImageGallery images={images} columns={3} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0a0a0a]">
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