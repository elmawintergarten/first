import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Terrassenüberdachung',
    description: 'Hochwertige Aluminium-Konstruktionen für ganzjährigen Schutz Ihrer Terrasse.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/c58b74222_WhatsAppImage2025-12-23at1747122.jpg',
    link: 'Terrassenueberdachung'
  },
  {
    title: 'Kaltwintergarten',
    description: 'Erweitern Sie Ihren Wohnraum mit einem eleganten Kaltwintergarten.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/8dee72e3e_WhatsAppImage2025-12-23at1747136.jpg',
    link: 'Kaltwintergarten'
  },
  {
    title: 'Vordach & Beschattung',
    description: 'Stilvolle Vordächer und Beschattungslösungen für jeden Eingangsbereich.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/b705f25b4_WhatsAppImage2025-12-23at1747164.jpg',
    link: 'VordachBeschattung'
  },
  {
    title: 'Fliegengitter',
    description: 'Maßgefertigte Fliegengitter für Fenster und Türen.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694af0b241460b5d5736113e/3b588c70c_Flieg4.png',
    link: 'Fliegengitter'
  }
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
            Unsere Leistungen
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Was wir für Sie <span className="font-bold">tun können</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Von der Planung bis zur Montage – wir bieten Ihnen hochwertige Lösungen aus einer Hand.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link 
                to={createPageUrl(service.link)}
                className="group block relative overflow-hidden h-[400px]"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#c9a962] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex items-center text-[#c9a962] text-sm font-medium">
                    Mehr erfahren
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}