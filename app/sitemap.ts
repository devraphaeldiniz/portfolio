import type { MetadataRoute } from "next";
import { cidades, servicos, siteUrl } from "@/lib/comercial";
import { projectsData } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...servicos.map((s) => ({ url: `${siteUrl}/servicos/${s.slug}` })),
    ...cidades.map((c) => ({ url: `${siteUrl}/atendimento/${c.slug}` })),
    { url: `${siteUrl}/portfolio` },
    ...projectsData.map((project) => ({ url: `${siteUrl}/projetos/${project.slug}` })),
  ];
}
