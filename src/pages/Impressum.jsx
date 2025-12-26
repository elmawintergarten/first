import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/shared/PageHeader';

export default function Impressum() {
  return (
    <div>
      <PageHeader 
        title="Impressum"
        subtitle="Angaben gemäß § 5 TMG"
      />

      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="bg-[#111111] border border-white/10 p-8 mb-8">
              <h2 className="text-2xl font-semibold text-white mb-6">ELMA DACH</h2>
              
              <div className="space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Geschäftsführer / Inhaber:</strong><br />
                  Ömer Yüksel
                </p>
                
                <p>
                  <strong className="text-white">Anschrift:</strong><br />
                  Lintforterstr. 37a<br />
                  47445 Moers
                </p>
                
                <p>
                  <strong className="text-white">Telefon:</strong><br />
                  <a href="tel:015253831017" className="text-[#c9a962] hover:underline">
                    0152-53831017
                  </a>
                </p>
                
                <p>
                  <strong className="text-white">E-Mail:</strong><br />
                  <a href="mailto:elmamontage@gmail.com" className="text-[#c9a962] hover:underline">
                    elmamontage@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">Haftungsausschluss</h3>
              
              <h4 className="text-lg font-medium text-white mt-6 mb-3">Haftung für Inhalte</h4>
              <p className="text-gray-400 leading-relaxed">
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen 
                Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind 
                wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte 
                fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine 
                rechtswidrige Tätigkeit hinweisen.
              </p>
              
              <h4 className="text-lg font-medium text-white mt-6 mb-3">Haftung für Links</h4>
              <p className="text-gray-400 leading-relaxed">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir 
                keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine 
                Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige 
                Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Urheberrecht</h3>
              <p className="text-gray-400 leading-relaxed">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten 
                unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, 
                Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes 
                bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
              <p className="text-gray-400 leading-relaxed mt-4">
                © {new Date().getFullYear()} ELMA DACH. Alle Rechte vorbehalten.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}