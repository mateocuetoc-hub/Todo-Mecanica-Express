import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

// Letra Archivo (licencia libre OFL). Es variable en grosor y en ancho.
const archivo = localFont({
  src: "./archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  title: "Todo Mecánica Express | Taller mecánico en San Felipe",
  description: "Taller mecánico en Barrancas, San Felipe. Consulta por tu vehículo, coordina tu visita y encuentra cómo llegar a Todo Mecánica Express.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es-CL"><body className={archivo.className}>{children}</body></html>;
}
