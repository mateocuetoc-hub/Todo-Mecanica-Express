# Sitio público de Todo Mecánica Express

Desde `web/`, instala las dependencias con `npm ci` y corre `npm run dev`.

## Contacto

Cuando el taller confirme su número público, crea `web/.env.local` y define
`NEXT_PUBLIC_WHATSAPP_NUMBER` con el código 56 y los nueve dígitos del número,
sin signos ni espacios. Reinicia `npm run dev` o recompila si el sitio ya se exportó.
Si el número falta, el sitio lleva al perfil de Instagram del taller.

La portada usa una ilustración de referencia en `src/app/portada.webp`. Puede
reemplazarse por una foto autorizada del taller; actualiza el texto de la figura.

## Verificar y publicar

Ejecuta `npm run lint` y `npm run build`. La carpeta `web/out/` contiene el sitio
estático que se sirve desde el alojamiento. Para revisar ese resultado localmente,
corre `python3 -m http.server 3000 --directory out` desde `web/`.
