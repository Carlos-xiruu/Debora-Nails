'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock3, ImageOff, Minus, Plus, Sparkles } from 'lucide-react';
import { servicesStorageBucket, supabase, supabaseUrl } from '../lib/supabase';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

type Service = {
  id: string | number;
  nome: string;
  descricao?: string | null;
  duracao?: string | null;
  preco?: number | string | null;
  imagens?: string[] | null;
  is_pacote?: boolean | null;
  [key: string]: unknown;
};

type ImageReference = { bucket?: string; path: string };

const imageFields = ['imagem_url', 'foto_url', 'imagem', 'image_url', 'image', 'imagem_path', 'foto_path', 'image_path'];

const whatsappUrl = (message: string) =>
  `https://wa.me/5547996987519?text=${encodeURIComponent(message)}`;

const readText = (value: unknown) => typeof value === 'string' && value.trim() ? value.trim() : undefined;

const formatPrice = (price: Service['preco']) => {
  const value = typeof price === 'string' ? Number(price.replace(',', '.')) : price;
  return typeof value === 'number' && Number.isFinite(value)
    ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : null;
};

const displayDescription = (description: Service['descricao'], price: string | null) => {
  if (!description || !price) return description;
  const cleanDescription = description.replaceAll(price, '').replace(/\s{2,}/g, ' ').replace(/\s+([,.!])/g, '$1').trim();
  return cleanDescription || undefined;
};

const absoluteUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : undefined;
  } catch {
    return undefined;
  }
};

const storageReference = (value: string): ImageReference | undefined => {
  if (!value.startsWith('storage://')) return undefined;
  const [bucket, ...path] = value.slice('storage://'.length).split('/');
  return bucket && path.length ? { bucket, path: path.join('/') } : undefined;
};

const bookingMessage = (service: Service, isPackage: boolean) => isPackage
  ? `Olá, Debora! Tenho interesse no pacote: ${service.nome}`
  : `Olá, Debora! Gostaria de agendar um horário para o serviço: ${service.nome}`;

const getServiceImage = (service: Service) => {
  const value = service.imagens?.map(readText).find(Boolean) ?? imageFields.map((field) => readText(service[field])).find(Boolean);
  if (!value) return undefined;

  const url = absoluteUrl(value);
  if (url) return url;

  if (/^\/?storage\/v1\/object\/(?:public|sign)\//.test(value) && supabaseUrl) {
    return new URL(value.startsWith('/') ? value : `/${value}`, supabaseUrl).toString();
  }

  // The original dashboard also permits bundled fallback images such as /01.jpg.
  if (value.startsWith('/')) return value;

  const reference = storageReference(value);
  const bucket = reference?.bucket ?? servicesStorageBucket;

  let path = reference?.path ?? value.replace(/^\/+/, '');
  if (path.startsWith(`${bucket}/`)) path = path.slice(bucket.length + 1);
  if (!path) return undefined;

  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
};

export default function ServicesShowcase() {
  const [services, setServices] = useState<Service[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [openId, setOpenId] = useState<Service['id'] | null>(null);
  const [photoId, setPhotoId] = useState<Service['id'] | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let isMounted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (!supabase) {
        setStatus('error');
        return;
      }

      const client = supabase;
      setStatus('loading');
      const loadServices = async () => {
        const { data, error } = await client
          .from('servicos')
          .select('id,nome,descricao,duracao,preco,imagens,is_pacote')
          .eq('ativo', true)
          .order('preco', { ascending: true });

        if (!isMounted) return;
        if (error) {
          setStatus('error');
          return;
        }

        const loaded = (data ?? []) as Service[];
        const first = loaded.find((service) => !service.is_pacote) ?? loaded[0];
        setServices(loaded);
        setOpenId(first?.id ?? null);
        setPhotoId(first?.id ?? null);
        setStatus('ready');
      };
      void loadServices();
    }, { rootMargin: '320px 0px' });

    observer.observe(section);
    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, []);

  const individualServices = services.filter((service) => !service.is_pacote);
  const packages = services.filter((service) => service.is_pacote);
  const photoService = services.find((service) => service.id === photoId) ?? services[0];

  const toggle = (id: Service['id']) => {
    setOpenId((current) => (current === id ? null : id));
    setPhotoId(id);
  };

  const renderGroup = (items: Service[], isPackage: boolean) => (
    <>
      <ul className="service-list">
        {items.map((service) => (
          <ServiceRow
            key={service.id}
            service={service}
            isPackage={isPackage}
            isOpen={openId === service.id}
            onToggle={() => toggle(service.id)}
            onPreview={() => setPhotoId(service.id)}
          />
        ))}
      </ul>
      <ul className="service-rail">
        {items.map((service) => <ServiceCard key={service.id} service={service} isPackage={isPackage} />)}
      </ul>
    </>
  );

  return (
    <section id="servicos" className="services-section" ref={sectionRef}>
      <div className="services-container">
        <Reveal className="services-heading">
          <h2>Seu ritual de beleza, do seu jeito.</h2>
          <p>Escolha o cuidado que combina com você e fale diretamente com a Debora para encontrar seu horário.</p>
        </Reveal>

        {status === 'loading' && <LoadingRows />}
        {status === 'error' && <ServicesMessage title="Não foi possível carregar os serviços agora." description="Fale diretamente com a Debora pelo WhatsApp para conhecer as opções disponíveis." />}
        {status === 'ready' && services.length === 0 && <ServicesMessage title="Novos cuidados estão sendo preparados." description="Fale com a Debora para conhecer os serviços disponíveis." />}
        {status === 'ready' && photoService && (
          <div className="service-menu">
            <figure className="service-menu-photo">
              <ServiceImage service={photoService} className="service-menu-frame" />
              <figcaption>{photoService.nome}</figcaption>
            </figure>

            <div className="service-menu-lists" onMouseLeave={() => setPhotoId((current) => openId ?? current)}>
              <p className="service-rail-hint">Deslize para o lado para ver todos.</p>
              {individualServices.length > 0 && renderGroup(individualServices, false)}
              {packages.length > 0 && (
                <div className="service-group">
                  <div className="service-group-heading">
                    <h3>Pacotes e assinaturas</h3>
                    <p>Constância para suas unhas estarem sempre impecáveis.</p>
                  </div>
                  {renderGroup(packages, true)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceImage({ service, className }: { service: Service; className: string }) {
  const image = getServiceImage(service);
  const [failedImage, setFailedImage] = useState<string | null>(null);

  return (
    <div className={className}>
      {image && image !== failedImage ? (
        <img key={image} src={image} alt={service.nome} className="service-image" loading="lazy" decoding="async" onError={() => setFailedImage(image)} />
      ) : (
        <div className="service-image-fallback" role="img" aria-label={`Imagem indisponível para ${service.nome}`}>
          <ImageOff size={25} strokeWidth={1.4} />
          <span>Debora Nails</span>
        </div>
      )}
    </div>
  );
}

function ServiceRow({ service, isPackage, isOpen, onToggle, onPreview }: {
  service: Service;
  isPackage: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onPreview: () => void;
}) {
  const price = formatPrice(service.preco);
  const description = displayDescription(service.descricao, price);
  const buttonId = `service-button-${service.id}`;
  const panelId = `service-panel-${service.id}`;
  const Heading = isPackage ? 'h4' : 'h3';

  return (
    <li className={`service-row${isOpen ? ' is-open' : ''}`} onMouseEnter={onPreview}>
      <Heading className="service-row-heading">
        <button id={buttonId} type="button" className="service-row-button" aria-expanded={isOpen} aria-controls={isOpen ? panelId : undefined} onClick={onToggle} onFocus={onPreview}>
          <span className="service-row-name">{service.nome}</span>
          {service.duracao && <span className="service-row-time"><Clock3 size={14} aria-hidden="true" /> {service.duracao}</span>}
          {price && <span className="service-row-price">{price}</span>}
          <span className="service-row-toggle" aria-hidden="true">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
        </button>
      </Heading>
      {isOpen && (
        <div id={panelId} role="region" aria-labelledby={buttonId} className="service-row-panel">
          {description && <p>{description}</p>}
          <a className="whatsapp-cta service-whatsapp-button" href={whatsappUrl(bookingMessage(service, isPackage))} target="_blank" rel="noreferrer">
            <span className="whatsapp-cta-mark"><WhatsAppIcon size={18} /></span>
            <span className="whatsapp-cta-label">{isPackage ? 'Quero este pacote' : 'Agendar pelo WhatsApp'}</span>
          </a>
        </div>
      )}
    </li>
  );
}

function ServiceCard({ service, isPackage }: { service: Service; isPackage: boolean }) {
  const price = formatPrice(service.preco);
  const description = displayDescription(service.descricao, price);
  const Heading = isPackage ? 'h4' : 'h3';
  const descriptionId = `service-card-description-${service.id}`;
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const element = descriptionRef.current;
    if (!element || !('ResizeObserver' in window)) return;

    const observer = new ResizeObserver(() => {
      if (element.classList.contains('is-expanded')) return;
      setIsTruncated(element.scrollHeight > element.clientHeight + 1);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <li className="service-card">
      <ServiceImage service={service} className="service-card-photo" />
      <Heading className="service-card-name">{service.nome}</Heading>
      <p className="service-card-meta">
        {price && <strong>{price}</strong>}
        {service.duracao && <span><Clock3 size={14} aria-hidden="true" /> {service.duracao}</span>}
      </p>
      {description && <p id={descriptionId} ref={descriptionRef} className={`service-card-description${isExpanded ? ' is-expanded' : ''}`}>{description}</p>}
      {description && (isTruncated || isExpanded) && (
        <button type="button" className="service-card-more" aria-expanded={isExpanded} aria-controls={descriptionId} onClick={() => setIsExpanded((open) => !open)}>
          {isExpanded ? 'Ver menos' : 'Ver mais'}
        </button>
      )}
      <a className="whatsapp-cta service-whatsapp-button" href={whatsappUrl(bookingMessage(service, isPackage))} target="_blank" rel="noreferrer">
        <span className="whatsapp-cta-mark"><WhatsAppIcon size={18} /></span>
        <span className="whatsapp-cta-label">{isPackage ? 'Quero este pacote' : 'Agendar pelo WhatsApp'}</span>
      </a>
    </li>
  );
}

function LoadingRows() {
  return <div className="service-loading" aria-label="Carregando serviços">{[1, 2, 3, 4, 5].map((item) => <div className="service-loading-row" key={item} />)}</div>;
}

function ServicesMessage({ title, description }: { title: string; description: string }) {
  return (
    <div className="services-message">
      <Sparkles size={22} />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={whatsappUrl('Olá, Debora! Gostaria de conhecer os serviços disponíveis.')} target="_blank" rel="noreferrer">Falar no WhatsApp <ArrowRight size={16} /></a>
    </div>
  );
}
