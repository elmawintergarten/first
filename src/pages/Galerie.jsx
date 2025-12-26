import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/shared/PageHeader';
import ImageGallery from '@/components/shared/ImageGallery';

const images = [
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/053785e64_WhatsAppImage2025-12-23at1747131.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/39bf445ca_WhatsAppImage2025-12-23at1747134.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/3853df29f_WhatsAppImage2025-12-23at1747136.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/c32a0d185_WhatsAppImage2025-12-23at1747137.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/02bdb41d3_WhatsAppImage2025-12-23at1747138.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/a2e26ce28_WhatsAppImage2025-12-23at1747141.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/b5bfba900_WhatsAppImage2025-12-23at1747142.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/22f71152c_WhatsAppImage2025-12-23at1747144.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/f636f4d02_WhatsAppImage2025-12-23at1747151.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/ca7c87f54_WhatsAppImage2025-12-23at1747156.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/a8b9cbe27_WhatsAppImage2025-12-23at1747157.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/0ca5b4338_WhatsAppImage2025-12-23at1747162.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/b7d227fcc_WhatsAppImage2025-12-23at1747163.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/61ae6962d_WhatsAppImage2025-12-23at1747165.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/d7217a5b7_WhatsAppImage2025-12-23at1747167.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/b328500b5_WhatsAppImage2025-12-23at174716.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/6cc55910f_WhatsAppImage2025-12-23at1747171.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/d450a5c49_WhatsAppImage2025-12-23at1747172.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/9822f33fe_WhatsAppImage2025-12-23at1747176.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/2cb81e118_WhatsAppImage2025-12-23at1747177.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/ffc1d79e7_WhatsAppImage2025-12-23at174717.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/1a7401156_WhatsAppImage2025-12-23at1747184.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/4fb0c4f57_WhatsAppImage2025-12-23at1747185.jpg',
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6939acbd80de0f662a5aa794/6b94d52c7_WhatsAppImage2025-12-23at1747186.jpg',
];

export default function Galerie() {
  return (
    <div>
      <PageHeader 
        title="Galerie"
        subtitle="Entdecken Sie unsere realisierten Projekte und lassen Sie sich inspirieren"
        backgroundImage={images[0]}
      />

      {/* Gallery Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
              Unsere Arbeit
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
              Referenzen & <span className="font-bold">Projekte</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Jedes Projekt ist einzigartig. Hier sehen Sie eine Auswahl unserer 
              erfolgreich abgeschlossenen Arbeiten.
            </p>
          </motion.div>

          <ImageGallery images={images} columns={4} />
        </div>
      </section>
    </div>
  );
}