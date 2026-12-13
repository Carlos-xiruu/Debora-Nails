'use client';

import Image from 'next/image';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

const whatsappUrl = `https://wa.me/5547996987519?text=${encodeURIComponent('Olá, Debora! Quero saber mais sobre os serviços e agendar um horário.')}`;

export default function WhatsAppWidget() {
  const [isGreetingVisible, setIsGreetingVisible] = useState(false);
  const [isGreetingClosing, setIsGreetingClosing] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsGreetingClosing(false);
      setIsGreetingVisible(true);
    }, 12_000);
    return () => window.clearTimeout(timer);
  }, []);

  const closeGreeting = () => {
    setIsGreetingClosing(true);
    window.setTimeout(() => setIsGreetingVisible(false), 220);
  };

  return (
    <div className="whatsapp-widget">
      {isGreetingVisible && (
        <aside className={`whatsapp-greeting${isGreetingClosing ? ' is-closing' : ''}`} aria-label="Convite para conversar pelo WhatsApp" aria-live="polite">
          <button className="whatsapp-greeting-close" type="button" onClick={closeGreeting} aria-label="Fechar convite"><X size={14} /></button>
          <div className="whatsapp-greeting-heading">
            <Image src="/debora.card.PNG" width={48} height={48} alt="Debora" className="whatsapp-avatar" />
            <div><strong>Quer agendar ou tirar uma dúvida?</strong><span>Debora Nails</span></div>
          </div>
          <p>Me chama no WhatsApp. Eu explico cada serviço, passo os valores e a gente combina o melhor dia para você.</p>
          <a className="whatsapp-cta whatsapp-cta-solid" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="whatsapp-cta-mark"><WhatsAppIcon size={18} /></span><span className="whatsapp-cta-label">Chamar no WhatsApp</span></a>
        </aside>
      )}
      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="whatsapp-launcher" aria-label="Conversar com a Debora pelo WhatsApp">
        <WhatsAppIcon size={27} />
      </a>
    </div>
  );
}
