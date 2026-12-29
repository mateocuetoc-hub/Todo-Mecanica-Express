"use client";

import { useState } from "react";
import { contactLink, whatsappReady } from "./contacto";

// nombre: lo que se ve en el botón. mensaje: lo que recibe el taller.
const fallas = [
  {
    id: "ruido",
    nombre: "Hace un ruido",
    mensaje: "Mi auto está haciendo un ruido raro.",
    icono: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
  },
  {
    id: "parte",
    nombre: "No parte",
    mensaje: "Mi auto no parte.",
    icono: "M3.5 8h17v10.5h-17zM6.5 8V5.5h3V8M14.5 8V5.5h3V8M7 13h3M14 13h3M15.5 11.5v3",
  },
  {
    id: "fuerza",
    nombre: "Pierde fuerza",
    mensaje: "Mi auto está perdiendo fuerza.",
    icono: "M4.5 17.5a9 9 0 1 1 15 0M12 14l-3.5-4.5M4.5 17.5h2M17.5 17.5h2M12 5.5V7",
  },
  {
    id: "luz",
    nombre: "Se prendió una luz",
    mensaje: "Se me prendió una luz en el tablero.",
    icono: "M3.5 10v6M3.5 13H6M6 9.5h3l1.5-2H15v2h2.5V12h2v-2H21v7h-1.5v-1.5h-2L15.5 18H9l-3-2.5zM9.5 4.8h5M12 4.8v2.7",
  },
  {
    id: "calienta",
    nombre: "Se calienta",
    mensaje: "Mi auto se está calentando.",
    icono: "M10 13.5v-8a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0zM12 9v8",
  },
  {
    id: "frena",
    nombre: "Frena mal",
    mensaje: "Mi auto está frenando mal.",
    icono: "M12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM12 9.5v3M12 14.6v.1M4.8 6.5a9 9 0 0 0 0 11M19.2 6.5a9 9 0 0 1 0 11",
  },
  {
    id: "mantencion",
    nombre: "Le toca mantención",
    mensaje: "Quiero hacerle la mantención a mi auto.",
    icono: "M4 6.5h16V20H4zM4 10.5h16M8 4v4M16 4v4M9 15l2.2 2.2 4.3-4.2",
  },
  {
    id: "otra",
    nombre: "No sé qué tiene",
    mensaje: "No sé qué tiene mi auto.",
    icono: "M4 5.5h16v11h-9L6.5 20v-3.5H4zM8.5 11h.1M12 11h.1M15.5 11h.1",
  },
];

const iconoElegida = "M5 12.5 9.5 17 19 7.5";

function datosDelAuto(modelo: string, anio: string) {
  if (modelo) return ` Es un ${modelo}${anio ? ` ${anio}` : ""}.`;
  if (anio) return ` Es del año ${anio}.`;
  return "";
}

export default function FormularioConsulta() {
  const [fallaId, setFallaId] = useState(fallas[0].id);
  const [modelo, setModelo] = useState("");
  const [anio, setAnio] = useState("");
  const [aviso, setAviso] = useState("");

  const falla = fallas.find((opcion) => opcion.id === fallaId) ?? fallas[0];
  const mensaje = `Hola, vi su página. ${falla.mensaje}${datosDelAuto(modelo.trim(), anio)} ¿Cuándo lo puedo llevar?`;

  // Instagram no permite abrir un chat con el texto escrito, así que lo copiamos.
  async function copiarMensaje() {
    try {
      await navigator.clipboard.writeText(mensaje);
      setAviso("Mensaje copiado. Pégalo en el chat de Instagram.");
    } catch {
      setAviso("No se pudo copiar. Selecciona el mensaje y cópialo a mano.");
    }
  }

  return (
    <form id="consulta" className="tme-formulario" onSubmit={(evento) => evento.preventDefault()}>
      <fieldset className="tme-grupo">
        <legend className="tme-leyenda">
          <h2>¿Qué le pasa a tu auto?</h2>
        </legend>
        <div className="tme-fallas">
          {fallas.map((opcion) => (
            <label key={opcion.id} className="tme-falla">
              <input
                type="radio"
                name="falla"
                value={opcion.id}
                checked={opcion.id === fallaId}
                onChange={() => setFallaId(opcion.id)}
              />
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                <path d={opcion.id === fallaId ? iconoElegida : opcion.icono} />
              </svg>
              <span>{opcion.nombre}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="tme-datos">
        <label>
          Marca y modelo, si lo sabes
          <input type="text" autoComplete="off" value={modelo} onChange={(evento) => setModelo(evento.target.value)} />
        </label>
        <label>
          Año
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            autoComplete="off"
            value={anio}
            onChange={(evento) => setAnio(evento.target.value.replace(/\D/g, ""))}
          />
        </label>
      </div>

      <p className="tme-mensaje">
        <span>Tu mensaje</span>
        {mensaje}
      </p>

      <a
        className="tme-enviar"
        href={contactLink(mensaje)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={whatsappReady ? undefined : copiarMensaje}
      >
        {whatsappReady ? "Enviar por WhatsApp" : "Copiar mensaje y abrir Instagram"}
      </a>
      <p className="tme-nota" role="status">
        {aviso || "Esta página no guarda tus datos. Tú decides si envías el mensaje."}
      </p>
    </form>
  );
}
