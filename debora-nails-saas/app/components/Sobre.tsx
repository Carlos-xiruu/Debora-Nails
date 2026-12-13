import Image from 'next/image';
import fotoDebora from '@/public/fotonova.jpeg';
import Reveal from './Reveal';

export default function Sobre() {
  return (
    <section id="sobre" className="about-section">
      <div className="about-container">
        <Reveal className="about-photo-wrap" delay={40}>
          <div className="about-photo">
            <Image
              src={fotoDebora}
              alt="Débora segurando três esmaltes em gel ao lado do rosto, com a prateleira de cores do estúdio ao fundo"
              fill
              placeholder="blur"
              sizes="(max-width: 760px) 100vw, 40vw"
              className="object-cover object-[50%_28%]"
            />
          </div>
          <p className="about-caption">Débora Silva, nail designer e maquiadora</p>
        </Reveal>
        <Reveal className="about-copy" delay={120}>
          <span className="section-label">Por trás de cada atendimento</span>
          <h2>Prazer, eu sou <em>a Débora.</em></h2>
          <div className="about-copy-body">
            <p className="about-lead">Por trás de cada detalhe existe uma mulher que ama transformar beleza em autoestima.</p>
            <p>Há mais de 6 anos venho aperfeiçoando minhas técnicas, aprendendo e construindo um trabalho que carrega muito de quem eu sou: <strong>dedicação, delicadeza, perfeccionismo e amor pelo que faço.</strong></p>
            <p>Para mim, cada cliente é única, e cada atendimento é uma oportunidade de fazer você se olhar no espelho e pensar: “era exatamente isso que eu queria.” Mais do que unhas, eu entrego cuidado, confiança e uma experiência feita para você.</p>
          </div>
          <p className="about-signature"><strong>6+</strong> anos dedicados ao nail design</p>
        </Reveal>
      </div>
    </section>
  );
}
