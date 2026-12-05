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
        <div className="shell header-inner">
          <a className="wordmark" href="#inicio">Todo Mecánica <strong>Express</strong></a>
          <nav aria-label="Navegación principal">
            <a href="#consultas">Consultas</a>
            <a href="#ubicacion">Ubicación</a>
          </nav>
          <a className="header-contact" href={contactLink()} target="_blank" rel="noopener noreferrer">
            {whatsappReady ? "WhatsApp" : "Contacto"} <Arrow diagonal />
          </a>
        </div>
      </header>

      <main id="contenido">
        <section className="hero shell" aria-labelledby="portada-titulo">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Barrancas, San Felipe</p>
            <h1 id="portada-titulo">Tu taller mecánico <em>en San Felipe.</em></h1>
            <p className="hero-description">Cuéntanos qué necesita tu vehículo y coordina tu visita directamente con Todo Mecánica Express.</p>
            <div className="button-row">
              <a className="button primary" href={contactLink()} target="_blank" rel="noopener noreferrer">
                {contactLabel} <Arrow diagonal />
              </a>
              <a className="button secondary" href="#consultas">Ver cómo consultar <Arrow /></a>
            </div>
          </div>
          <figure className="hero-visual" aria-label="Ilustración automotriz">
            <div className="visual-label"><span>TODO MECÁNICA EXPRESS</span><span>SAN FELIPE</span></div>
            <div className="visual-baseline"><span>ILUSTRACIÓN AUTOMOTRIZ</span></div>
          </figure>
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

        <section className="shell location" id="ubicacion" aria-labelledby="ubicacion-titulo">
          <div><p className="eyebrow"><span /> Ubicación</p><h2 id="ubicacion-titulo">Nos encuentras en Barrancas</h2><p>{address}.</p></div>
          <a className="button secondary" href={map} target="_blank" rel="noopener noreferrer">Cómo llegar <Arrow diagonal /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#inicio">Todo Mecánica <strong>Express</strong></a>
          <span>Barrancas, San Felipe</span>
          <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram <Arrow diagonal /></a>
        </div>
      </footer>
    </>
  );
}
