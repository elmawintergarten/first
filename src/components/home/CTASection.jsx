import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#c9a962]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c9a962]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
            Kostenloses Erstgespräch
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Bereit für Ihr <span className="font-bold">Traumdach?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Vereinbaren Sie noch heute ein kostenloses Beratungsgespräch. 
            Wir erstellen Ihnen ein individuelles Angebot nach Ihren Wünschen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to={createPageUrl('Kontakt')}>
              <Button 
                size="lg"
                className="bg-[#c9a962] hover:bg-[#b8984f] text-black px-8 py-6 text-lg font-medium rounded-none transition-all duration-300 group"
              >
                Jetzt Kontakt aufnehmen
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-gray-400">
            <a 
              href="tel:015253831017" 
              className="flex items-center gap-3 hover:text-[#c9a962] transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>0152-53831017</span>
            </a>
            <a 
              href="mailto:elmamontage@gmail.com" 
              className="flex items-center gap-3 hover:text-[#c9a962] transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>elmamontage@gmail.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}