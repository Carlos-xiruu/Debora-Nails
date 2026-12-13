import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import capa from '@/public/capanova.jpeg';

const whatsappUrl = 'https://wa.me/5547996987519?text=Ol%C3%A1%2C%20D%C3%A9bora!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.';

function TopCoatBrush() {
  return (
    <svg viewBox="0 0 180 500" role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id="brush-handle" x1="0" x2="1">
          <stop stopColor="#2d101b" />
          <stop offset=".46" stopColor="#8c5365" />
          <stop offset=".64" stopColor="#f3c9bd" />
          <stop offset="1" stopColor="#3c1624" />
        </linearGradient>
        <linearGradient id="brush-metal" x1="0" x2="1">
          <stop stopColor="#936c57" />
          <stop offset=".5" stopColor="#f7dfbe" />
          <stop offset="1" stopColor="#765044" />
        </linearGradient>
        <linearGradient id="brush-bristles" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f9eee6" />
          <stop offset="1" stopColor="#cc9d91" />
        </linearGradient>
      </defs>
      <path d="M36 8C36-4 144-4 144 8l-11 222H47L36 8Z" fill="url(#brush-handle)" />
      <path d="M47 226h86l-8 76H55l-8-76Z" fill="url(#brush-metal)" />
      <path d="M55 294h70l16 126c3 23-15 70-51 72-36-2-54-49-51-72l16-126Z" fill="url(#brush-bristles)" />
      <path d="M62 308h56l8 113c1 13-8 39-36 46-28-7-37-33-36-46l8-113Z" fill="rgba(255,255,255,.38)" />
      <path d="M66 21h48" stroke="rgba(255,255,255,.6)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function CinematicHero() {
  return (
    <section id="inicio" className="cinematic-hero" aria-labelledby="hero-title">
      <div className="cinematic-image">
        <Image
          src={capa}
          alt="Mão com unhas amendoadas em francesinha vermelha feitas pela Débora"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="cinematic-wash" aria-hidden="true" />
      <div className="top-coat-gloss" aria-hidden="true" />
      <div className="top-coat-brush" aria-hidden="true"><TopCoatBrush /></div>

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
