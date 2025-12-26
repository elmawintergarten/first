import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Clock } from 'lucide-react';

const features = [
  { icon: Award, text: 'Höchste Qualitätsstandards' },
  { icon: Users, text: 'Persönliche Beratung' },
  { icon: Clock, text: 'Termingerechte Ausführung' },
  { icon: CheckCircle2, text: 'Faire Preise' },
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
              Über uns
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              Ihr Partner für <span className="font-bold">hochwertige Überdachungen</span>
            </h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              ELMA DACH steht für jahrelange Erfahrung im Bereich Terrassenüberdachungen, 
              Kaltwintergärten und Vordächer. Wir kombinieren fachliche Kompetenz mit 
              persönlichem Service und liefern maßgeschneiderte Lösungen für jeden Anspruch.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Von der ersten Beratung über die präzise Planung bis zur fachgerechten Montage – 
              bei uns erhalten Sie alles aus einer Hand. Qualität, Transparenz und 
              langfristige Kundenbeziehungen stehen bei uns an erster Stelle.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <feature.icon className="w-5 h-5 text-[#c9a962]" />
                  <span className="text-gray-300 text-sm">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div 
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/24e3dfb31_WhatsAppImage2025-12-23at1747124.jpg')`,
              }}
            />
            <div className="absolute -bottom-8 -left-8 bg-[#c9a962] p-8">
              <div className="text-4xl font-bold text-black mb-1">10+</div>
              <div className="text-black/70 text-sm">Jahre Erfahrung</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}