import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { areaAtiva } from "@/lib/cliente/config";

export const metadata: Metadata = {
  title: "Área do cliente",
  description: "Contratos, recibos e andamento do seu projeto.",
  robots: { index: false, follow: false },
};

export default async function LayoutCliente({ children }: { children: ReactNode }) {
  await connection();
  if (!areaAtiva) notFound();
  return children;
}
