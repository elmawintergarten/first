import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await base44.entities.ContactMessage.create({
      ...formData,
      status: 'neu'
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Ihre Nachricht wurde erfolgreich gesendet!');
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#111111] border border-white/10 p-12 text-center"
      >
        <CheckCircle className="w-16 h-16 text-[#c9a962] mx-auto mb-6" />
        <h3 className="text-2xl font-semibold text-white mb-4">
          Vielen Dank für Ihre Nachricht!
        </h3>
        <p className="text-gray-400 mb-6">
          Wir werden uns schnellstmöglich bei Ihnen melden.
        </p>
        <Button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              name: '',
              email: '',
              phone: '',
              service: '',
              subject: '',
              message: ''
            });
          }}
          variant="outline"
          className="border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-black rounded-none"
        >
          Neue Nachricht senden
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="bg-[#111111] border border-white/10 p-8"
    >
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-300">Name *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-[#0a0a0a] border-white/10 text-white rounded-none focus:border-[#c9a962]"
            placeholder="Ihr Name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-300">E-Mail *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-[#0a0a0a] border-white/10 text-white rounded-none focus:border-[#c9a962]"
            placeholder="ihre@email.de"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-gray-300">Telefon</Label>
          <Input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="bg-[#0a0a0a] border-white/10 text-white rounded-none focus:border-[#c9a962]"
            placeholder="Ihre Telefonnummer"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="service" className="text-gray-300">Gewünschte Leistung</Label>
          <Select
            value={formData.service}
            onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}
          >
            <SelectTrigger className="bg-[#0a0a0a] border-white/10 text-white rounded-none focus:border-[#c9a962]">
              <SelectValue placeholder="Bitte wählen" />
            </SelectTrigger>
            <SelectContent className="bg-[#111111] border-white/10">
              <SelectItem value="terrassenueberdachung">Terrassenüberdachung</SelectItem>
              <SelectItem value="kaltwintergarten">Kaltwintergarten</SelectItem>
              <SelectItem value="vordach">Vordach</SelectItem>
              <SelectItem value="beschattung">Beschattung</SelectItem>
              <SelectItem value="fliegengitter">Fliegengitter</SelectItem>
              <SelectItem value="sonstiges">Sonstiges</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <Label htmlFor="subject" className="text-gray-300">Betreff</Label>
        <Input
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="bg-[#0a0a0a] border-white/10 text-white rounded-none focus:border-[#c9a962]"
          placeholder="Betreff Ihrer Anfrage"
        />
      </div>

      <div className="space-y-2 mb-8">
        <Label htmlFor="message" className="text-gray-300">Nachricht *</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="bg-[#0a0a0a] border-white/10 text-white rounded-none focus:border-[#c9a962] resize-none"
          placeholder="Beschreiben Sie Ihr Projekt..."
        />
      </div>

      <p className="text-gray-500 text-sm mb-6">
        Ihre Daten werden vertraulich behandelt und nur zur Bearbeitung Ihrer Anfrage verwendet. 
        Detaillierte Informationen finden Sie in unserer Datenschutzerklärung.
      </p>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#c9a962] hover:bg-[#b8984f] text-black py-6 text-lg font-medium rounded-none transition-all duration-300"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 w-5 h-5 animate-spin" />
            Wird gesendet...
          </>
        ) : (
          <>
            <Send className="mr-2 w-5 h-5" />
            Nachricht senden
          </>
        )}
      </Button>
    </motion.form>
  );
}