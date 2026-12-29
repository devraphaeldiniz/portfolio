import type { Metadata } from "next";
import PortfolioPage from "@/components/portfolio-page";

const title = "Portfólio de desenvolvedor full stack";
const description =
  "Portfólio de Raphael Diniz, desenvolvedor full stack júnior com Node.js, TypeScript, Java (Spring Boot) e PostgreSQL. Projetos no ar, código aberto, experiência e currículo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: { type: "profile", title: `${title} | Raphael Diniz`, description, url: "/portfolio", siteName: "Raphael Diniz", locale: "pt_BR", images: ["/opengraph-image"] },
};

export default function Page() {
  return <PortfolioPage />;
}
