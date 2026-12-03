"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function ProcessSection() {
  const timelineData = [
    {
      title: "2025",
      date: "Deloitte (atualmente)",
      content: (
        <div className="space-y-4">
          <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
            Designer multimidia
          </h4>
          <p className="font-nohemi text-base text-white/60 max-w-lg">
           - Designer multimidia  - Web design  - Front-end  - UI/UX  - 3D  
          </p>
          <p className="font-nohemi text-base text-white/60 max-w-lg">
           Atuando no segmento de educação e treinamentos coorporativos, inovação e tecnologia. 
          </p>
          <ul className="space-y-2 font-nohemi text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Desenvolvimento de material gráfico, digital, impressos, animações, ilustrações e etc
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Animações 2D e 3D, vinhetas, e motion graphics
            </li> 
          </ul>
        </div>
      ),
    },
    {
      title: "2024 - 2025",
      date: "Faculdade Sebrae",
      content: (
        <div className="space-y-4">
          <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
            Designer multimidia Senior
          </h4>
          <p className="font-nohemi text-base text-white/60 max-w-lg">
            Atuação no desenvolvimento de conteúdos formativos digitais e projetos educacionais, incluindo criação de objetos SCORM, PIV e iniciativas de atualização pedagógica e tecnológica. Responsável também por atividades de design gráfico, branding, edição e manipulação de imagens, diagramação de materiais digitais e impressos, web design, desenvolvimento front-end (HTML e CSS) e motion design.
          </p>
          {/* <ul className="space-y-2 font-nohemi text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Wireframing & Prototyping
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Visual Design System
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Motion Design
            </li>
          </ul> */}
        </div>
      ),
    },
    {
      title: "2023 - 2024",
      date: "CNPQ",
      content: (
        <div className="space-y-4">
          <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
            Designer multimidia
          </h4>
          <p className="font-nohemi text-base text-white/60 max-w-lg">
            Atuação em produção 3D, abrangendo modelagem, texturização, renderização, rigging, iluminação e animação utilizando Blender. Desenvolvimento de interfaces e páginas web com HTML, CSS, Bootstrap e JavaScript, além de criação de peças gráficas, edição e tratamento de imagens e diagramação utilizando ferramentas como Photoshop, InDesign, Inkscape, Krita, Illustrator e Premiere.
          </p>
          {/* <ul className="space-y-2 font-nohemi text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              React & Next.js Development
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Three.js & WebGL Integration
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Performance Optimization
            </li>
          </ul> */}
        </div>
      ),
    },
    {
      title: "2021 - 2023",
      date: "Afferolab",
      content: (
        <div className="space-y-4">
          <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
            Designer multimidia
          </h4>
          <p className="font-nohemi text-base text-white/60 max-w-lg">
            Atuação no desenvolvimento de conteúdos formativos digitais e objetos de aprendizagem SCORM e PIV, incluindo interpretação de storyboards e criação de projetos voltados à inovação pedagógica e tecnológica na educação. Experiência em design gráfico, branding, UI/UX design, edição e manipulação de imagens, diagramação de materiais digitais e impressos, web design e desenvolvimento front-end com HTML, CSS, Git, GitHub, Flamboyan, Gulp e Node.js, além de edição de vídeo.
          </p>
          {/* <ul className="space-y-2 font-nohemi text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Quality Assurance
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Deployment & CI/CD
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Ongoing Maintenance
            </li>
          </ul> */}
        </div>
      ),
    },
    {
      title: "2018 - 2019",
      date: "Saint-Gobain Abrasivos",
      content: (
        <div className="space-y-4">
          <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
            Diretor de Arte e publicidade
          </h4>
          <p className="font-nohemi text-base text-white/60 max-w-lg">
            Atuação no desenvolvimento de materiais gráficos institucionais para comunicação interna e externa, em formatos impressos e digitais, incluindo campanhas, apresentações, animações, e-mail marketing e peças promocionais. Criação de embalagens, rótulos, etiquetas e caixas, além de diagramação de manuais, catálogos e brand books. Responsável pela interpretação e acompanhamento de briefings, desenvolvimento de conceitos criativos, criação de layouts, edição e manipulação de imagens, verificação de identidade visual (Key Visual) e finalização de arquivos para produção (arte-final). Atendimento às marcas Norton, Carborundum e Classic.
          </p>
          {/* <ul className="space-y-2 font-nohemi text-sm text-white/50">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Quality Assurance
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Deployment & CI/CD
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent-blue" />
              Ongoing Maintenance
            </li>
          </ul> */}
        </div>
      ),
    },
  ];

  return (
    <section
      id="process"
      className="relative min-h-screen w-full py-32 md:py-48 bg-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent" />

      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-16 md:mb-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
          <div>
            <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
              Minha jornada até hoje...
            </span>
            <h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
              Jornada
            </h2>
            <p className="font-nohemi text-lg text-white/50 max-w-xl">
              A seguir, você pode conferir um pouco da minha experiência profissional até o momento.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <Timeline data={timelineData} />
      </div>
    </section>
  );
}
