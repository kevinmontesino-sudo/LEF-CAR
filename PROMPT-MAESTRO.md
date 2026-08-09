# PROMPT MAESTRO — LEF-CAR (Arquitectura Multipágina & Diseño Land Rover)

Vas a construir/continuar el sitio oficial de LEF-CAR, una concesionaria multimarca argentina.

## Stack
Next.js 14 (App Router) + Tailwind CSS + TypeScript + Archivo (Google Fonts).

## Reglas de oro del Diseño (Estilo Land Rover Argentina)
1. **LUJO & MINIMALISMO:** Espaciado amplio, fotografías de alta definición, tipografía en mayúsculas con interletreado amplio (`tracking-[0.2em]` a `tracking-[0.45em]`).
2. **ARQUITECTURA MULTIPÁGINA PURA (Sin Scroll Largo por Anclajes JS):**
   - `/` → Home con Hero de 3 paneles interactivas, accesos rápidos y destacados.
   - `/0km` → Catálogo dedicado exclusivamente a vehículos 0 KM.
   - `/usados` → Catálogo dedicado a Usados Seleccionados.
   - `/marcas` → Índice oficial con las 10 marcas (`Jeep`, `Renault`, `Chevrolet`, `Nissan`, `BAIC`, `Volkswagen`, `Toyota`, `Chery`, `Fiat`, `RAM`) y contador de unidades.
   - `/marcas/[slug]` → Catálogo exclusivo por fabricante (ej. `/marcas/toyota`, `/marcas/fiat`) para compartir por WhatsApp. PROHIBIDO usar la palabra "showroom" en cualquier texto del sitio: siempre "el local" / "nuestro local".
   - `/local` → Dealer Locator inspirado en Land Rover con horarios día por día (Lunes a Viernes, Sábados, Domingos y Feriados).
   - `/vehiculo/[id]` → Detalle individual de cada unidad con galería de fotos.

3. **HERO INTERACTIVO:** 3 paneles verticales con imágenes cinematográficas HD en `public/hero/` (`0km.png`, `usados.png`, `marcas.png`), zoom progresivo (`scale-110`) al hacer hover, iluminación dinámica y botón que pasa de delineado a blanco sólido.
4. **CABEZAL (NAV):** 76px de altura, fondo SÓLIDO blanco (`#fff`), sin blur ni glassmorphism, borde inferior 1px `#e4e4e4`. Logo real (`lef-car logo.png`) a la izquierda, altura ~38-42px, sin recortar ni estirar. Links de texto a la derecha (0 KM · USADOS · MARCAS · VENÍ AL LOCAL), 11px, peso 700, uppercase, tracking .12em, color `--ink` (#1a1f24). WhatsApp: SOLO el glifo del ícono (sin texto, sin píldora, sin fondo de color), trazo monoline, color `--ink` por defecto y el rojo de marca `#b4323c` al hover. Mismo tamaño que un link de texto (~20px). Pestaña activa: subrayado fino 2px en `#b4323c` (el rojo del logo), nada más — sin cambiar el fondo del link.
5. **CONVERSIÓN:** Todos los botones de consulta abren WhatsApp con texto precargado `Hola, me interesa [MODELO]`.

## Fotos & Datos
- El stock vive en `/data/vehiculos.json`.
- Las fotos de autos viven en `/public/autos/`.
- La configuración general de número de WhatsApp, dirección y horarios vive en `/config.ts`.
