import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/shared/PageHeader';

export default function Datenschutz() {
  return (
    <div>
      <PageHeader 
        title="Datenschutzerklärung"
        subtitle="Informationen zum Schutz Ihrer Daten"
      />

      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-[#111111] border border-white/10 p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">1. Datenschutz auf einen Blick</h2>
              
              <h3 className="text-lg font-medium text-white mb-3">Allgemeine Hinweise</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren 
                personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene 
                Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
              
              <h3 className="text-lg font-medium text-white mb-3">Datenerfassung auf dieser Website</h3>
              <p className="text-gray-400 leading-relaxed">
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. 
                Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">2. Verantwortliche Stelle</h2>
              <p className="text-gray-400 leading-relaxed">
                <strong className="text-white">ELMA DACH</strong><br />
                Ömer Yüksel<br />
                Lintforterstr. 37a<br />
                47445 Moers<br /><br />
                Telefon: 0152-53831017<br />
                E-Mail: elmamontage@gmail.com
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">3. Datenerfassung auf dieser Website</h2>
              
              <h3 className="text-lg font-medium text-white mb-3">Kontaktformular</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben 
                aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten 
                zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns 
                gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
              
              <h3 className="text-lg font-medium text-white mb-3">Server-Log-Dateien</h3>
              <p className="text-gray-400 leading-relaxed">
                Der Provider der Seiten erhebt und speichert automatisch Informationen in 
                so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. 
                Dies sind: Browsertyp und Browserversion, verwendetes Betriebssystem, Referrer URL, 
                Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage, IP-Adresse.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">4. Ihre Rechte</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger 
                und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben 
                außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese 
                Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, 
                unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen 
                Daten zu verlangen.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">5. Cookies</h2>
              <p className="text-gray-400 leading-relaxed">
                Diese Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem 
                Rechner abgelegt werden und die Ihr Browser speichert. Die meisten der von uns 
                verwendeten Cookies sind so genannte „Session-Cookies". Sie werden nach Ende Ihres 
                Besuchs automatisch gelöscht. Andere Cookies bleiben auf Ihrem Endgerät gespeichert, 
                bis Sie diese löschen.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">6. Kontakt</h2>
              <p className="text-gray-400 leading-relaxed">
                Bei Fragen zur Erhebung, Verarbeitung oder Nutzung Ihrer personenbezogenen Daten, 
                bei Auskünften, Berichtigung, Sperrung oder Löschung von Daten wenden Sie sich bitte an:
              </p>
              <p className="text-gray-400 mt-4">
                <a href="mailto:elmamontage@gmail.com" className="text-[#c9a962] hover:underline">
                  elmamontage@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}