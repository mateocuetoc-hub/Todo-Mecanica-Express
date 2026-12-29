import Image from "next/image";
import logoTaller from "./logo-taller.png";
import fondoTaller from "./fondo-taller.webp";

const instagram = "https://www.instagram.com/todomecanicaexpress/";
const address = "Camino vecinal, parcela 10, Barrancas, San Felipe, Valparaíso";
const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

// El número publicado es opcional. Si no está configurado, usamos el Instagram del taller.
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
const whatsappReady = Boolean(whatsappNumber && /^56\d{9}$/.test(whatsappNumber));
const generalMessage = "Hola, vi la página de Todo Mecánica Express. Quisiera consultar por mi vehículo.";

function contactLink(message = generalMessage) {
  return whatsappReady
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : instagram;
}

const inquiries = [
  {
    title: "Quiero consultar por un servicio",
    description: "Cuéntanos qué trabajo necesitas y para qué vehículo.",
    message: "Hola, quisiera consultar por un servicio. Mi vehículo es ___ y necesito ___.",
  },
  {
    title: "Mi auto presenta una falla",
    description: "Si escuchas un ruido o viste una luz en el tablero, descríbenos cuándo ocurre.",
    message: "Hola, quisiera consultar por una falla. Mi vehículo es ___ y le está pasando ___.",
  },
  {
    title: "Quiero coordinar una visita",
    description: "Escríbenos para consultar disponibilidad y coordinar tu llegada.",
    message: "Hola, quisiera coordinar una visita al taller. ¿Tienen disponibilidad?",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? "M7 17 17 7M7 7h10v10" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}

export default function Home() {
  const contactLabel = whatsappReady ? "Escribir por WhatsApp" : "Escribir por Instagram";

  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="site-header" id="inicio">
        <nav className="shell tme-menu" aria-label="Navegación principal">
          <a href="#consultas">Consultas</a>
          <a href="#ubicacion">Ubicación</a>
          <a
            className="header-contact"
            href={contactLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {whatsappReady ? "WhatsApp" : "Contacto"} <Arrow diagonal />
          </a>
        </nav>
      </header>

      <main id="contenido">
        <section
          id="tme-portada"
          aria-labelledby="portada-titulo"
          style={{
            backgroundImage: `linear-gradient(#14141455, transparent 45%, #141414), url("${fondoTaller.src}")`,
          }}
        >
          <div>
            <div className="tme-logo-portada">
              <Image
                src={logoTaller}
                alt="Todo Mecánica Express"
                loading="eager"
                unoptimized
              />
            </div>
            <p className="tme-zona">Barrancas · San Felipe</p>
            <h1 id="portada-titulo">Tu taller mecánico</h1>
            <p className="tme-bajada">Consulta por tu vehículo y coordina tu visita.</p>
            <div className="tme-botones">
              <a href={contactLink()}  target="_blank" rel="noopener noreference">
                {contactLabel}
              </a>
                
              <a href="#consultas">Ver consultas</a>
            </div>
          </div>

          <style>{`
            #tme-portada {
              display: grid;
              place-items: center;
              min-height: 78svh;
              padding: 56px 20px;
              background: #141414 center / cover no-repeat;
              color: #faf7ef;
              text-align: center;
            }
            #tme-portada > div { width: min(100%, 700px); }
            #tme-portada .tme-zona {
              display: inline-block;
              margin: 0 0 18px;
              padding: 5px 12px;
              border: 1px solid #ffe34d66;
              border-radius: 999px;
              background: #141414d9;
              color: #ffe34d;
              font-size: .75rem;
              font-weight: 700;
              letter-spacing: .1em;
              text-transform: uppercase;
            }
            #tme-portada h1 {
              margin: 0;
              font-size: clamp(2.2rem, 5.4vw, 4.75rem);
              line-height: 1.03;
              text-wrap: balance;
            }
            #tme-portada h1 span { display: block; color: #ffe34d; }
            #tme-portada .tme-bajada {
              max-width: 40ch;
              margin: 20px auto 26px;
              color: #f0ebe2;
            }
            #tme-portada .tme-botones {
              display: flex;
              justify-content: center;
              flex-wrap: wrap;
              gap: 12px;
            }
            #tme-portada .tme-botones a {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              min-height: 46px;
              padding: 10px 18px;
              border: 1px solid #b8b4aa;
              border-radius: 6px;
              background: #141414d9;
              color: #faf7ef;
              font-weight: 700;
            }
            #tme-portada .tme-botones a:first-child {
              background: #ffe34d;
              border-color: #ffe34d;
              color: #141414;
            }
            @media (max-width: 600px) {
              #tme-portada { min-height: 72svh; background-position: 67% center; }
            }
            #inicio .tme-menu {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-wrap: wrap;
              gap: 8px clamp(12px, 4vw, 52px);
              min-height: 60px;
              padding-block: 8px;
              font-size: .9rem;
            }

            #tme-portada .tme-logo-portada {
              width: clamp(200px, 27vw, 292px);
              aspect-ratio: 4 / 3;
              margin: 0 auto 12px;
              overflow: hidden;
              mix-blend-mode: screen;
            }

            #tme-portada .tme-logo-portada img {
              display: block;
              width: 100%;
              height: 100%;
              object-fit: cover;
            }

            #tme-portada h1 { font-size: clamp(1.6rem, 3vw, 2.6rem); }
            #tme-portada .tme-bajada { margin: 12px auto 22px; }
            #tme-portada .tme-contacto-pendiente {
              display: inline-flex;
              align-items: center;
              padding: 10px 18px;
              border: 1px solid #555;
              border-radius: 6px;
              background: #242424;
              color: #c4c4c4;
              font-weight: 700;
            }
          `}</style>
        </section>

        <section className="consultations" id="consultas" aria-labelledby="consultas-titulo">
          <div className="shell section-shell">
            <div className="section-heading">
              <div><p className="eyebrow"><span /> Consultas</p><h2 id="consultas-titulo">¿Qué necesita tu auto?</h2></div>
              <p>Elige cómo quieres empezar. La atención se coordina directamente con el taller.</p>
            </div>
            <div className="inquiry-grid">
              {inquiries.map((inquiry, index) => (
                <article className="inquiry" key={inquiry.title}>
                  <span className="index" aria-hidden="true">0{index + 1}</span>
                  <h3>{inquiry.title}</h3>
                  <p>{inquiry.description}</p>
                  <a href={contactLink(inquiry.message)} target="_blank" rel="noopener noreferrer" aria-label={`${inquiry.title}: ${contactLabel}`}>
                    {whatsappReady ? "Abrir WhatsApp" : "Abrir Instagram"} <Arrow diagonal />
                  </a>
                </article>
              ))}
            </div>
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
                href="https://www.tiktok.com/@todomecanicaexpress"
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
            <a href="https://www.facebook.com/p/Todo-MecanicaExpress-100095188005309/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.tiktok.com/@todomecanicaexpress" target="_blank" rel="noopener noreferrer">TikTok</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
