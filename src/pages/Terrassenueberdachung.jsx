import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import ImageGallery from '@/components/shared/ImageGallery';

const images = [
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/c58b74222_WhatsAppImage2025-12-23at1747122.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/f4125404d_WhatsAppImage2025-12-23at1747133.jpeg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/61fb3fa67_WhatsAppImage2025-12-23at174713.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/b705f25b4_WhatsAppImage2025-12-23at1747164.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/1aa0ba696_WhatsAppImage2025-12-23at1747173.jpg',
];

const benefits = [
  'Hochwertige Aluminium-Konstruktion',
  'VSG-Sicherheitsglas',
  'Integrierte LED-Beleuchtung möglich',
  'Regenrinne mit Fallrohr',
  'Individuelle Maßanfertigung',
  'Fachgerechte Montage'
];

export default function Terrassenueberdachung() {
  return (
    <div>
      <PageHeader 
        title="Terrassenüberdachung"
        subtitle="Genießen Sie Ihre Terrasse bei jedem Wetter – mit einer hochwertigen Überdachung von ELMA DACH"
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
                Premium Qualität
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
                Ihre Terrasse, <span className="font-bold">neu definiert</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Eine Terrassenüberdachung von ELMA DACH erweitert Ihren Wohnraum und schützt 
                zuverlässig vor Regen, Schnee und zu starker Sonneneinstrahlung. Unsere 
                Konstruktionen aus hochwertigem Aluminium sind langlebig, pflegeleicht und 
                fügen sich harmonisch in jede Architektur ein.
              </p>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Ob mit Glas, Polycarbonat oder als Lamellendach – wir finden die perfekte 
                Lösung für Ihre Anforderungen und Ihr Budget.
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
            Wir freuen uns auf Ihr Projekt!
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