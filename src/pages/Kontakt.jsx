import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import ContactForm from '@/components/contact/ContactForm';

const contactInfo = [
  {
    icon: Phone,
    title: 'Telefon',
    content: '0152-53831017',
    link: 'tel:015253831017'
  },
  {
    icon: Mail,
    title: 'E-Mail',
    content: 'elmamontage@gmail.com',
    link: 'mailto:elmamontage@gmail.com'
  },
  {
    icon: MapPin,
    title: 'Adresse',
    content: 'Lintforterstr. 37a, 47445 Moers',
    link: null
  },
  {
    icon: Clock,
    title: 'Geschäftszeiten',
    content: 'Mo-Fr: 8:00 - 18:00 Uhr',
    link: null
  }
];

export default function Kontakt() {
  return (
    <div>
      <PageHeader 
        title="Kontakt"
        subtitle="Wir freuen uns auf Ihre Anfrage – kontaktieren Sie uns noch heute"
      />

      {/* Contact Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <span className="text-[#c9a962] text-sm tracking-[0.3em] uppercase mb-4 block">
                Kontaktdaten
              </span>
              <h2 className="text-3xl font-light text-white mb-6">
                So erreichen <span className="font-bold">Sie uns</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Wir antworten in der Regel innerhalb von 24 Stunden werktags. 
                Für dringende Anfragen erreichen Sie uns auch telefonisch.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-[#c9a962]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#c9a962]" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium mb-1">{item.title}</h3>
                      {item.link ? (
                        <a 
                          href={item.link}
                          className="text-gray-400 hover:text-[#c9a962] transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-gray-400">{item.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-[#111111] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.6789!2d6.6221!3d51.4517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b8b8f8c8f8f8f8%3A0x0!2sLintforterstr.%2037a%2C%2047445%20Moers!5e0!3m2!1sde!2sde!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="ELMA DACH Standort"
        />
      </section>
    </div>
  );
}