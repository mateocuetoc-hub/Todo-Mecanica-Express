import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo Mecánica Express | Taller mecánico en San Felipe",
  description: "Taller mecánico en Barrancas, San Felipe. Consulta por tu vehículo, coordina tu visita y encuentra cómo llegar a Todo Mecánica Express.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es-CL"><body>{children}</body></html>;
}
