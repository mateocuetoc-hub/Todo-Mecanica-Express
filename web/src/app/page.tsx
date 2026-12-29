import Image from "next/image";
import caratulaVideo from "./caratula-video.webp";
import { contactLink, facebook, instagram, map, tiktok, whatsappReady } from "./contacto";
import FormularioConsulta from "./formulario-consulta";
import fotoGalpon from "./galpon.webp";
import logoTaller from "./logo-taller.png";
import fotoPortada from "./portada-noche.webp";
import "./portada.css";
import "./secciones.css";

const pasos = [
  {
    titulo: "Leemos tu mensaje",
    texto: "No tienes que saber qué pieza falla. Con lo que nos cuentas basta para partir.",
  },
  {
    titulo: "Coordinamos la visita",
    texto: "Acordamos contigo cuándo traer el auto al taller.",
  },
  {
    titulo: "Te explicamos qué tiene",
    texto: "Revisamos el auto y te damos el diagnóstico y el presupuesto.",
  },
  {
    titulo: "Tú decides",
    texto: "Partimos el trabajo cuando nos das el visto bueno.",
  },
];

// Datos por confirmar con el taller. Mientras estén vacíos no aparecen en la página.
const horario = "";
const preguntas = [
  { pregunta: "¿Cobran por revisar el auto?", respuesta: "" },
  { pregunta: "¿El trabajo tiene garantía?", respuesta: "" },
  { pregunta: "¿Cómo puedo pagar?", respuesta: "" },
].filter(({ respuesta }) => respuesta);

const redes = [
  { nombre: "Instagram", url: instagram },
  { nombre: "Facebook", url: facebook },
  { nombre: "TikTok", url: tiktok },
];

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
            <a className="tme-solo-ancho" href="#proceso">Cómo funciona</a>
            <a className="tme-solo-ancho" href="#taller">Nuestro trabajo</a>
            <a href="#llegar">Cómo llegar</a>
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
              <a href="#llegar">Cómo llegar</a>
            </div>
            <FormularioConsulta />
          </div>
        </section>

        <section className="tme-seccion tme-clara" id="proceso" aria-labelledby="proceso-titulo">
          <div className="tme-contenido">
            <h2 id="proceso-titulo">Qué pasa después de escribir</h2>
            <ol className="tme-pasos">
              {pasos.map(({ titulo, texto }, indice) => (
                <li key={titulo}>
                  <span aria-hidden="true">{indice + 1}</span>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ol>

            {preguntas.length > 0 && (
              <div className="tme-preguntas">
                <h3>Antes de traer el auto</h3>
                <div>
                  {preguntas.map(({ pregunta, respuesta }) => (
                    <details key={pregunta} name="preguntas">
                      <summary>{pregunta}</summary>
                      <p>{respuesta}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="tme-seccion" id="taller" aria-labelledby="taller-titulo">
          <div className="tme-contenido tme-dos">
            <div>
              <h2 id="taller-titulo">Conoce nuestro trabajo</h2>
              <p className="tme-bajada">Mira el taller y al equipo antes de traer tu auto.</p>
              <p className="tme-bajada">
                Más videos en{" "}
                <a href={tiktok} target="_blank" rel="noopener noreferrer">TikTok</a> e{" "}
                <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              </p>
            </div>
            <video
              className="tme-video"
              src="/una-pieza-mas.mp4"
              poster={caratulaVideo.src}
              aria-label="Video: instalación del letrero de Todo Mecánica Express"
              controls
              playsInline
              preload="none"
            />
          </div>
        </section>

        <section className="tme-seccion tme-clara" id="llegar" aria-labelledby="llegar-titulo">
          <div className="tme-contenido tme-dos">
            <div>
              <h2 id="llegar-titulo">Cómo llegar</h2>
              <dl className="tme-datos-taller">
                <div>
                  <dt>Dirección</dt>
                  <dd>Camino vecinal, parcela 10, Barrancas, San Felipe</dd>
                </div>
                <div>
                  <dt>Referencia</dt>
                  <dd>Galpón rojo con el letrero de motor</dd>
                </div>
                {horario && (
                  <div>
                    <dt>Horario</dt>
                    <dd>{horario}</dd>
                  </div>
                )}
              </dl>
              <a className="tme-mapa" href={map} target="_blank" rel="noopener noreferrer">
                Abrir en Google Maps
              </a>
            </div>
            <Image
              className="tme-galpon"
              src={fotoGalpon}
              alt="Entrada del taller: galpón rojo con el portón abierto y el letrero arriba"
              unoptimized
            />
          </div>
        </section>
      </main>

      <footer className="tme-pie">
        <div className="tme-contenido">
          <span>Todo Mecánica Express</span>
          <nav aria-label="Redes sociales del taller">
            {redes.map(({ nombre, url }) => (
              <a key={nombre} href={url} target="_blank" rel="noopener noreferrer">{nombre}</a>
            ))}
          </nav>
        </div>
      </footer>

      {/* Accesos fijos abajo, solo en celular. */}
      <nav className="tme-accesos" aria-label="Contacto rápido">
        <a
          href={contactLink("Hola, vi su página y quiero consultar por mi auto.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          {whatsappReady ? "WhatsApp" : "Instagram"}
        </a>
        <a href="#llegar">Cómo llegar</a>
      </nav>
    </>
  );
}
