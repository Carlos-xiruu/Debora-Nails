import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import capa from '@/public/capanova.jpeg';

const whatsappUrl = 'https://wa.me/5547996987519?text=Ol%C3%A1%2C%20Debora!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

export default function CinematicHero() {
  return (
    <section id="inicio" className="cinematic-hero" aria-labelledby="hero-title">
      <div className="cinematic-image">
        <Image
          src={capa}
          alt="Mão com unhas amendoadas em francesinha vermelha feitas pela Debora"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="cinematic-wash" aria-hidden="true" />
      <div className="top-coat-gloss" aria-hidden="true" />

      <div className="cinematic-content">
        <div className="cinematic-title">
          <p className="cinematic-kicker">Nail designer em Jaraguá do Sul</p>
          <h1 id="hero-title"><span>O detalhe</span> <em>muda tudo.</em></h1>
        </div>
        <div className="cinematic-booking">
          <p className="cinematic-description">Alongamento, banho de gel e esmaltação com técnica e calma, para unhas que duram de verdade.</p>
          <a className="cinematic-action" href={whatsappUrl} target="_blank" rel="noreferrer">Agendar pelo WhatsApp</a>
        </div>
      </div>
      <a className="cinematic-scroll" href="#sobre"><span>Conheça o estúdio</span><ArrowDown size={17} aria-hidden="true" /></a>
    </section>
  );
}
