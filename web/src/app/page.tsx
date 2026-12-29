import Image from "next/image";
import { address, facebook, instagram, map, tiktok } from "./contacto";
import FormularioConsulta from "./formulario-consulta";
import logoTaller from "./logo-taller.png";
import fotoPortada from "./portada-noche.webp";
import "./portada.css";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? "M7 17 17 7M7 7h10v10" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="tme-barra" id="inicio">
        <div className="tme-contenido">
          <a className="tme-marca" href="#inicio">
            <Image src={logoTaller} alt="" unoptimized />
            Todo Mecánica Express
          </a>
          <nav className="tme-menu" aria-label="Navegación principal">
            <a className="tme-solo-ancho" href="#videos">Nuestro trabajo</a>
            <a href="#ubicacion">Cómo llegar</a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="tme-portada" aria-labelledby="portada-titulo">
          <div className="tme-contenido">
            <Image
              className="tme-foto"
              src={fotoPortada}
              alt="Letrero de neón de Todo Mecánica Express encendido de noche"
              loading="eager"
              fetchPriority="high"
              unoptimized
            />
            <div className="tme-presentacion">
              <h1 id="portada-titulo">Taller mecánico en San Felipe</h1>
              <p>Cuéntanos qué le pasa a tu auto y coordinamos tu visita al taller, en Barrancas.</p>
              <a href="#ubicacion">Cómo llegar</a>
            </div>
            <FormularioConsulta />
          </div>
        </section>

        <section id="videos" className="shell section-shell" aria-labelledby="videos-titulo">
          <p className="eyebrow" style={{ color: "#ffe34d" }}>Desde el taller</p>
          <h2 id="videos-titulo">Mira cómo trabajamos</h2>
          <div className="tme-videos">
            <div style={{ maxWidth: 320, marginInline: "auto" }}>
              <video
                src="/una-pieza-mas.mp4"
                aria-label="Una pieza más — Todo Mecánica Express"
                controls
                playsInline
                preload="metadata"
                style={{ display: "block", width: "100%", borderRadius: 12 }}
              />

              <a
                href={tiktok}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block", marginTop: 12, color: "#ffe34d" }}
              >
                Ver más en TikTok ↗
              </a>
            </div>

            <div className="tme-clips">
              {[
                ["TikTok · Video 2", "https://www.tiktok.com/@todomecanicaexpress/video/7671140425943584021"],
                ["TikTok · Video 3", "https://www.tiktok.com/@todomecanicaexpress/video/7571997474244627720"],
                ["TikTok · Video 4", "https://www.tiktok.com/@todomecanicaexpress/video/7576501088178818322"],
                ["Instagram · Reel 1", "https://www.instagram.com/todomecanicaexpress/reel/DgH8PnWhOem/"],
                ["Instagram · Reel 2", "https://www.instagram.com/todomecanicaexpress/reel/DgFxP9Ovahq/"],
                ["Instagram · Reel 3", "https://www.instagram.com/todomecanicaexpress/reel/Db8x5t6pWRS/"],
              ].map(([titulo, url]) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                  <span aria-hidden="true">▶</span> {titulo} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <style>{`
            #videos .tme-videos {
              display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; margin-top: 24px;
            }
            #videos .tme-destacado {
              display: grid; align-content: end; justify-items: start; gap: 6px;
              min-height: 280px; padding: 24px; border-radius: 14px;
              background-color: #1c1c1c; background-size: cover; background-position: center;
              color: #fff;
            }
            #videos .tme-destacado > span {
              padding: 8px 14px; border-radius: 8px; background: #ffe34d; color: #141414;
            }
            #videos .tme-destacado strong { font-size: 1.5rem; }
            #videos .tme-clips { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
            #videos .tme-clips a {
              display: flex; align-items: center; gap: 8px; padding: 12px;
              border: 1px solid #444; border-radius: 10px; background: #222;
            }
            #videos .tme-clips a span { color: #ffe34d; }
            #videos .tme-clips a span:last-child { margin-left: auto; }
            #videos .tme-clips a:hover { border-color: #ffe34d; }
            @media (max-width: 720px) {
              #videos .tme-videos { grid-template-columns: 1fr; }
            }
            @media (max-width: 400px) {
              #videos .tme-clips { grid-template-columns: 1fr; }
            }
          `}</style>
        </section>

        <section className="shell location" id="ubicacion" aria-labelledby="ubicacion-titulo">
          <div><p className="eyebrow"><span /> Ubicación</p><h2 id="ubicacion-titulo">Nos encuentras en Barrancas</h2><p>{address}.</p></div>
          <a className="button secondary" href={map} target="_blank" rel="noopener noreferrer">Cómo llegar <Arrow diagonal /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a href="#inicio">
            <Image
              src={logoTaller}
              alt="Todo Mecánica Express, volver al inicio"
              width={128}
              height={128}
              unoptimized
            />
          </a>
          <span>Barrancas, San Felipe</span>
          <nav aria-label="Redes sociales del taller" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
