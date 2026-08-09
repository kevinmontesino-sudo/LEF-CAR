# DOCUMENTO DE TRASPASO — PROYECTO LEF-CAR

**Fecha de Última Actualización:** 31 de Julio de 2026  
**Proyecto:** Concesionaria LEF-CAR  
**Stack:** Next.js 14 (App Router) + Tailwind CSS + TypeScript + Archivo (Google Fonts)  
**Ubicación:** `/Users/usuario/Documents/LEF-CAR`

---

## 1. Resumen de lo Realizado en la Última Sesión (31 de Julio de 2026)

### A. Transición a Arquitectura Multipágina Pura (Estilo Land Rover Argentina)
Se eliminó por completo el desplazamiento con anclajes JS internos (`#0km`, `#usados`, `#marcas`) en favor de un sistema de navegación por pestañas e itinerarios con URLs propias en el **App Router de Next.js**:

1. **`/` (Inicio / Home):**
   - Héroe cinematográfico de 3 paneles verticales (`0 KM`, `USADOS`, `MARCAS`).
   - Secciones de vista previa para 0 KM y Usados Destacados con botón directos a sus catálogos.
   - Mosaico interactivo de las 10 marcas oficiales.
   - Tarjeta de invitación a la sucursal.

2. **`/0km` (Catálogo 0 KM):**
   - Página dedicada exclusivamente al stock de unidades 0 KM.
   - Encabezado de sección `CatHead` y grilla de fichas técnicas con botón directo a WhatsApp.

3. **`/usados` (Usados Seleccionados):**
   - Catálogo exclusivo de unidades usadas inspeccionadas.
   - Desglose técnico de año, kilometraje y especificaciones.

4. **`/marcas` (Índice de Marcas):**
   - Vista completa de fabricantes (`Jeep`, `Renault`, `Chevrolet`, `Nissan`, `BAIC`, `Volkswagen`, `Toyota`, `Chery`, `Fiat`, `RAM`).
   - Muestra tarjetas elegantes con el conteo dinámico de unidades disponibles por cada fabricante.

5. **`/marcas/[slug]` (Showrooms por Marca - ej. `/marcas/toyota`, `/marcas/fiat`):**
   - Rutas dinámicas individuales por cada marca.
   - Permite compartir directamente por WhatsApp el link de una marca específica a un cliente.

6. **`/local` (Dealer Locator - Vení al Local):**
   - Diseño inspirado en la sección de concesionarios de Land Rover Argentina.
   - **Desglose de horarios de atención día por día:**
     - Lunes a Viernes: 09:00 - 19:00 hs
     - Sábados: 09:00 - 13:00 hs
     - Domingos y Feriados: Cerrado
   - Teléfono comercial, dirección, botón directo a WhatsApp Comercial y botón "Cómo llegar" (Google Maps).

7. **`/vehiculo/[id]` (Ficha de Detalle):**
   - Página de detalle individual por cada unidad con galería de fotos.

---

### B. Rediseño Estético de Lujo (Nav & Hero)

- **Cabezal Superior (Nav - `components/Nav.tsx`):**
  - **Altura:** Ampliada a 84px con efecto *glassmorphism* (`backdrop-blur-md` sobre blanco 95%).
  - **Logo Centrado:** Logo oficial [public/logo.png](file:///Users/usuario/Documents/LEF-CAR/public/logo.png) destacado con mayor presencia visual (`h-14 w-52`).
  - **Tipografía:** Mayúsculas con interletreado amplio (`tracking-[0.2em]`) e indicador sutil de pestaña activa (`border-b`).
  - **Íconos Minimalistas:**
    - Pin de localización vectorizado para la opción `VISÍTANOS`.
    - Ícono oficial vectorizado verde para `WHATSAPP`.

- **Hero 3 Paneles Interactivas (`components/Hero.tsx`):**
  - **Imágenes Cinematográficas HD en `public/hero/`:**
    - `0km.png`: SUV de lujo sobre carretera de montaña al atardecer.
    - `usados.png`: Cockpit interior en cuero, volante y tablero digital iluminado estilo Land Rover Defender.
    - `marcas.png`: Parrilla frontal y ópticas LED encendidas en showroom.
  - **Efectos al pasar el cursor (Hover):**
    - **Zoom progresivo de la imagen:** `scale-110` con transición suavizada de 700ms.
    - **Iluminación/Enfoque:** El panel enfocado aclara su sombra y los paneles laterales se atenúan.
    - **Animación del botón:** El botón pasa de borde delineado a fondo blanco sólido con texto negro al hacer hover.

---

## 2. Estado Actual del Código y Verificación

- **Compilación Estática:** `npm run build` ejecutado exitosamente. **24/24 páginas prerenderizadas estáticamente sin errores**.
- **Servidor:** Corriendo en producción/desarrollo (`http://localhost:3005`).
- **Configuración:** Centralizada en `config.ts` con todos los slugs de marcas, número de WhatsApp y horarios detallados.

---

## 3. Próximos Pasos Pendientes (Sesión Siguiente)

1. **Carga de Fotos Reales de Stock:**
   - Consultar el mapeo de carpetas de fotos físicas (`0km/` y `usado/`) y copiarlas a `/public/autos/`.
2. **Actualización de Stock Real:**
   - Completar `/data/vehiculos.json` con los modelos, fichas técnicas, precios/taglines y fotos reales.
3. **Ajuste de Datos de Contacto:**
   - Reemplazar el número de WhatsApp `5491100000000` y la dirección de ejemplo en `config.ts` por los reales.
4. **Despliegue:**
   - Publicación en Vercel con dominio definitivo.

---

## 4. Indicaciones para la Próxima Sesión (Prompt)

```markdown
Hola, continuemos con el desarrollo del sitio de LEF-CAR.

Revisá el documento `HANDOVER-CLAUDE.md` donde está registrado todo lo hecho en la última sesión:
- Arquitectura multipágina pura (Next.js App Router) con rutas /0km, /usados, /marcas, /marcas/[slug] y /local.
- Rediseño estético de Nav (logo grande centrado, íconos de localización y WhatsApp) y Hero (3 paneles con fotos HD cinematográficas en public/hero/ y animaciones zoom hover estilo Land Rover).
- Compilación verificada (24/24 páginas estáticas).

Hoy avanzamos con el **Paso 4: Carga de fotos reales a /public/autos/, actualización del stock en vehiculos.json y datos de contacto reales en config.ts**.
```
