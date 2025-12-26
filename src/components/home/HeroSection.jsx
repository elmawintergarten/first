import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/382187faf_WhatsAppImage2025-12-23at1747123.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#0a0a0a]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span 
            className="inline-block text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-6 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Qualität & Handwerk seit Jahren
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-tight">
            <span className="font-bold">ELMA</span> DACH
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light max-w-3xl mx-auto leading-relaxed">
            Ihre Experten für Terrassenüberdachungen, Kaltwintergärten, 
            Vordächer, Beschattungen und Fliegengitter
          </p>
          
          <p className="text-lg text-gray-400 mb-12 font-light">
            Zuverlässig. Kompetent. Persönlich.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to={createPageUrl('Kontakt')}>
              <Button 
                size="lg"
                className="bg-[#c9a962] hover:bg-[#b8984f] text-black px-8 py-6 text-lg font-medium rounded-none transition-all duration-300 group"
              >
                Kostenlose Beratung anfragen
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <a href="tel:015253831017">
              <Button 
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg font-medium rounded-none transition-all duration-300"
              >
                <Phone className="mr-2 w-5 h-5" />
                0152-53831017
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div 
              className="w-1 h-2 bg-[#c9a962] rounded-full mt-2"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}