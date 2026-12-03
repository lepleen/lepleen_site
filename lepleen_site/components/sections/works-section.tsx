"use client";

import React from "react";
import { FocusCards } from "@/components/ui/focus-cards";

export function WorksSection() {
  const projects = [
    {
      title: "Judgment Day",
      src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c1c073168618203.643f23cd7770c.jpg",
      category: "Modelagem 3d",
      description:
        "Desevolvimento de concept art e modelagem 3D.",
      link: "https://www.behance.net/gallery/168618203/Judgment-Day-Horror-scene",
      target: "_blank",
    },
    {
      title: "Identidade visual sebrae 2025 - EAD",
      src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/8a82b6220474603.67fb5af5b4efb.png",
      category: "Identidade visual",
      description:
        "Desenvolvimento de identidade visual e materiais gráficos para o curso de graduação e pós-graduação EAD da faculdade Sebrae.",
      link: "https://www.behance.net/gallery/220474603/IDV-2025-faculdade-sebrae-ead",
    },
    {
      title: "Projetos front-end",
      src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/515079174869929.64a9de9480c92.jpg",
      category: "Web design",
      description:
        "Alguns projetos desenvolvidos para demonstrar as habilidades adquiridas até o momentos.",
      link: "https://www.behance.net/gallery/174869929/Portifolio-Web-design",
    },
    {
      title: "Agência Café",
      src: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f92d0f95256603.5fb448e254e75.png",
      category: "Identidade visual",
      description:
        "Projeto de desenvolvimento de uma agência digital fictícia nomeada de Café, em homenagem ao combustível que move designers, programadores e trabalhadores no geral.",
      link: "https://www.behance.net/gallery/95256603/Caf-Agencia-digital",
    },
    {
      title: "The dugeon of my life",
      src: "https://images.unsplash.com/photo-1786989906323-2d5016760f21?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      category: "UI/UX - Design gráfico",
      description:
        "Projeto de apresentação pessoal para demonstração de conhecimento em UI e UX, pensando no fluxo de navegação, interface para além das aplicações e códigos.",
      link: "https://www.behance.net/gallery/151157911/Personal-Brand-Presentation",
    },
    {
      title: "CONTINUA EM BREVE...",
      src: "https://images.unsplash.com/photo-1607434472257-d9f8e57a643d?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      category: "Looooading...",
      description:
        "",
      link: " ",
    },
  ];

  return (
    <section
      id="work"
      className="relative min-h-screen w-full py-32 md:py-48 bg-black"
    >
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-white/[0.02] via-transparent to-transparent" />

      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
                Trabalhos selecionados
              </span>
              <h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                Projetos
              </h2>
            </div>

            <p className="font-nohemi text-base md:text-lg text-white/50 max-w-md">
              Uma seleção criteriosa de projetos que demonstram minha expertise na criação de experiências digitais.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-8 h-px bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
        </div>

        {/* Projects grid */}
        <FocusCards cards={projects} />

        {/* View all link */}
        <div className="mt-16 flex justify-center">
          <a
            href="https://www.behance.net/Lepleen"
            className="group inline-flex items-center gap-3 font-nohemi text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-300"
            data-cursor-hover
          >
            <span>Ver todos os projetos!</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
