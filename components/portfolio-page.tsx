"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, MessageCircle, FileText, User } from "lucide-react";
import { projectsData } from "@/lib/projects";
import AstaCarSpotlight from "@/components/astacar-spotlight";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const skills = [
  { name: "TypeScript / JavaScript / SQL", category: "Linguagens" },
  { name: "Node.js / Express / Fastify", category: "Back-end" },
  { name: "Java 21 / Spring Boot", category: "Back-end" },
  { name: "Next.js / React / Tailwind", category: "Front-end" },
  { name: "PostgreSQL & Supabase", category: "Banco de Dados" },
  { name: "RLS, RBAC & JWT", category: "Segurança" },
  { name: "Docker & CI/CD", category: "DevOps" },
  { name: "Workers, Filas & APIs", category: "Engenharia" }
];

const featuredSlugs = ["gestao-compras-cotacoes", "nexus-shop"];
const featuredProjects = featuredSlugs
  .map((slug) => projectsData.find((project) => project.slug === slug))
  .filter((project): project is (typeof projectsData)[number] => Boolean(project));
const spotlightSlug = "rentalcar";
const otherProjects = projectsData.filter(
  (project) => !featuredSlugs.includes(project.slug) && project.slug !== spotlightSlug
);

export default function PortfolioPage() {
  const whatsappUrl = "https://wa.me/5531971611211?text=Ol%C3%A1%20Raphael,%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar!";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white font-sans relative">
      {/* Botão Flutuante do WhatsApp */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm shadow-xl shadow-emerald-900/30 hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <nav aria-label="Navegação principal" className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-6 py-3">
          <Link href="/" className="font-semibold tracking-tight text-white">Raphael Diniz</Link>
          <div className="flex items-center gap-4 sm:gap-6 text-sm text-slate-300">
            <a href="#astacar" className="hidden sm:inline hover:text-white transition-colors">AstaCar</a>
            <a href="#projetos" className="hover:text-white transition-colors">Projetos</a>
            <a href="#experiencia" className="hidden sm:inline hover:text-white transition-colors">Experiência</a>
            <a href="#sobre" className="hidden sm:inline hover:text-white transition-colors">Sobre</a>
            <a href="#contato" className="rounded-lg bg-blue-600 px-3 py-1.5 font-medium text-white hover:bg-blue-500 transition-colors">Contato</a>
          </div>
        </nav>
      </header>

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 relative z-10">
        {/* Hero Section */}
        <section id="inicio" className="scroll-mt-20 pb-20 border-b border-slate-800">
          <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
          <div className="space-y-6">
          <motion.div 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Disponível para novas oportunidades
          </motion.div>
          <motion.a
            href="/projetos/gestao-compras-cotacoes"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="ml-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-sm font-medium hover:bg-cyan-400/20 transition-colors"
          >
            Novo: Gestão de Compras em Java e Spring Boot <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>

          <motion.h1 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Raphael Diniz
          </motion.h1>

          <motion.p 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-2xl text-slate-300 max-w-3xl leading-relaxed"
          >
            <span className="text-white font-medium">Desenvolvedor Backend/Fullstack Júnior</span> focado em Node.js, TypeScript, Java (Spring Boot) e PostgreSQL. Construo do banco ao deploy: o AstaCar, meu projeto de locadora de carros, está no ar, com Mercado Pago em modo de teste e 105 testes de unidade.
          </motion.p>

          <motion.div 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-all shadow-lg shadow-emerald-600/20"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" /> Chamar no WhatsApp
            </a>
            <a 
              href="/curriculo.pdf" 
              download="Raphael_Diniz_Curriculo.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-lg shadow-blue-600/20"
            >
              <FileText className="w-4 h-4" /> Baixar Currículo (PDF)
            </a>
            <a 
              href="https://linkedin.com/in/devraphaeldiniz" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-white text-sm font-medium transition-all"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
            <a 
              href="https://github.com/devraphaeldiniz" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-white text-sm font-medium transition-all"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
          </motion.div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://avatars.githubusercontent.com/u/207482093?s=460&v=4"
            alt="Foto de Raphael Diniz"
            width={224}
            height={224}
            className="h-24 w-24 md:h-56 md:w-56 shrink-0 rounded-full border-2 border-slate-800 object-cover shadow-2xl shadow-blue-900/30"
          />
          </div>
        </section>

        {/* Projeto principal */}
        <AstaCarSpotlight />

        {/* Tecnologias */}
        <section className="py-16 border-b border-slate-800">
          <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-8">
            Domínio Técnico & Tecnologias
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors"
              >
                <div className="text-xs text-blue-400 font-medium mb-1">{skill.category}</div>
                <div className="text-sm font-semibold text-slate-200">{skill.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Projetos em Destaque */}
        <section id="projetos" className="scroll-mt-20 py-20 space-y-12 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">Projetos</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2">O que eu construí</h2>
            <p className="text-slate-300 text-base mt-2 max-w-2xl">Projetos autorais, desafios técnicos de vagas e estudos. Todos têm o código aberto no GitHub, e o AstaCar, o Gestão de Compras e o Nexus Shop têm demonstração no ar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((proj, idx) => (
              <motion.div 
                key={proj.slug}
                initial={{ y: 12 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900/90 transition-all group shadow-sm hover:shadow-lg hover:shadow-blue-500/5 focus-within:ring-2 focus-within:ring-blue-500"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-blue-400 font-semibold uppercase tracking-wider">{proj.category}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <Link href={`/projetos/${proj.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none">
                      {proj.title}
                    </Link>
                    <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </h3>

                  <p className="text-base text-slate-300 leading-relaxed">
                    {proj.shortDescription}
                  </p>

                  <ul className="space-y-2 py-2 border-y border-slate-800/60 my-4">
                    {proj.highlights.slice(0, 3).map((highlight, hIdx) => (
                      <li key={hIdx} className="text-sm text-slate-300 flex items-start gap-2">
                        <span className="text-blue-500 font-bold mt-0.5">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800/60">
                  <span className="text-xs font-semibold text-blue-400 group-hover:underline">
                    Ver estudo de caso e código →
                  </span>
                  
                  {proj.demo && (
                    <a 
                      href={proj.demo} 
                      target="_blank" 
                      rel="noreferrer"
                      className="relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {otherProjects.length > 0 && (
            <div className="space-y-6 pt-8">
              <div>
                <h3 className="text-xl font-bold text-white">Outros projetos</h3>
                <p className="text-sm text-slate-300 mt-1">Explore também os demais repositórios e estudos de caso.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherProjects.map((project) => (
                  <Link key={project.slug} href={`/projetos/${project.slug}`} className="group rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:bg-slate-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                    <span className="text-xs uppercase tracking-wider text-blue-400">{project.category}</span>
                    <h3 className="mt-2 font-semibold text-white group-hover:text-blue-400">{project.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.shortDescription}</p>
                    <span className="mt-4 inline-block text-xs font-semibold text-blue-400">Ver estudo de caso →</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Experiência e atuação */}
         <section id="experiencia" className="scroll-mt-20 py-20 space-y-10 border-b border-slate-800">
           <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Experiência</h2>
           <p className="text-slate-300 leading-relaxed max-w-3xl">Comecei do lado da operação, automatizei o meu próprio trabalho e hoje construo projetos próprios e atendo clientes como freelancer. A trajetória completa está no LinkedIn.</p>
           <div className="grid gap-4 md:grid-cols-2">
             {[
               ["Dez 2026", "Freelancer · SaaS jurídico", "Validei a segurança de uma plataforma multiempresa em Next.js e Supabase antes da entrada de dados reais: rotas de servidor, permissões do banco, isolamento entre empresas, login, 2FA e teste de volume, com relatório para uma cliente não técnica."],
               ["2026 · atual", "AstaCar · Projeto autoral", "Plataforma de aluguel de carros no ar na Vercel: Mercado Pago em modo de teste, Hasura, prevenção de overbooking no PostgreSQL e 105 testes de unidade."],
               ["2022 a 2026", "Comprador · Rodoagro", "Único comprador da empresa. Automatizei o fluxo de cotações em JavaScript, integrado à API do ERP Omie, e reduzi em até 25% o custo de algumas máquinas."],
               ["2020 a 2022", "Coordenador de logística · JM Gestão de Transportes", "Liderança operacional em um dos maiores hubs do Mercado Livre, com foco em prazos, SLAs e eliminação de gargalos."],
             ].map(([period, title, text]) => (
               <article key={title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"><span className="text-xs font-semibold uppercase tracking-wider text-blue-400">{period}</span><h3 className="mt-2 font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p></article>
             ))}
           </div>
         </section>

         {/* Seção Sobre Mim */}
        <section id="sobre" className="scroll-mt-20 py-20 space-y-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blue-400">
            <User className="w-4 h-4" /> Sobre Mim
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Do chão da operação para o código
          </h2>
          <div className="space-y-4 text-slate-300 text-base leading-relaxed max-w-4xl">
            <p>
              Antes do código, eu trabalhava com compras e logística. Foi automatizando o meu próprio trabalho, uma rotina de cotações integrada ao ERP, que descobri que queria construir software. Essa origem me deixou pragmático: sistema bom resolve um gargalo real e não corrompe dado.
            </p>
            <p>
              Hoje trabalho com Node.js, TypeScript e PostgreSQL, com atenção especial à segurança no próprio banco (Row Level Security, triggers e constraints) e a processamento assíncrono. Escrevo código testável, converso bem com produto e entrego de ponta a ponta.
            </p>
          </div>
          <div className="pt-8 space-y-4 max-w-4xl border-t border-slate-800/60">
            <h3 className="text-xl font-bold text-white pt-4">Fora do código</h3>
            <p className="text-slate-300 text-base leading-relaxed">
              Sou da região de BH, MG, e o primeiro da minha família a chegar à faculdade. Montei meu próprio PC peça por peça, e foi fuçando nele que o hábito de desmontar as coisas para entender como funcionam virou profissão. É o mesmo instinto do tempo de mecânico: abrir, diagnosticar, consertar.
            </p>
            <p className="text-slate-300 text-base leading-relaxed">
              No tempo livre vou de academia, jogos e carros, de preferência entendendo o que tem embaixo do capô, além de filmes e séries com uma boa trilha sonora. E sou competitivo do jeito certo: problema que me vence hoje vira o primeiro item da lista de amanhã.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer id="contato" className="scroll-mt-20 pt-12 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Raphael Diniz. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="mailto:devraphaeldiniz@gmail.com" className="hover:text-blue-400 transition-colors">E-mail</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">WhatsApp</a>
            <a href="https://github.com/devraphaeldiniz" target="_blank" rel="noreferrer" className="hover:text-slate-400 transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/devraphaeldiniz" target="_blank" rel="noreferrer" className="hover:text-slate-400 transition-colors">LinkedIn</a>
          </div>
        </footer>
      </div>
    </main>
  );
}
