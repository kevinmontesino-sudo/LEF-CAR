# Prompts para Antigravity — LEF-CAR

Poné `lefcar.html` y `DESIGN.md` en la raíz del proyecto antes de empezar.

## Prompt 1 — Estructura
```
Creá un proyecto Next.js 14 (App Router) + Tailwind para una concesionaria
llamada LEF-CAR. Leé DESIGN.md y lefcar.html: son la fuente de verdad del
diseño y NO podés desviarte de ellos.

En este primer paso solo quiero la estructura, sin estilos finos:
- Página única (landing) con: nav fija, hero de 3 paneles (0 KM / USADOS /
  MARCAS), catálogo agrupado por marca, sección Marcas, sección Vení al
  local, footer.
- Los vehículos se cargan desde /data/vehiculos.json con este formato:
  { "marca": "Toyota", "modelo": "Hilux", "condicion": "0km" | "usado",
    "tagline": "...", "specs": ["...", "..."], "anio": 2023, "km": 50000,
    "imagen": "/autos/hilux.jpg" }
- Componente <FichaVehiculo> reutilizable.
No inventes secciones nuevas.
```

## Prompt 2 — Diseño
```
Aplicá el diseño exacto de lefcar.html a los componentes: paleta, tipografía
Archivo, espaciados, tracking, alternado de fondos y líneas divisorias.
Compará el resultado visual contra lefcar.html; deben ser indistinguibles.
```

## Prompt 3 — Pulido
```
- Hovers según DESIGN.md (scale en botones de hero, cambio de fondo en
  botones oscuros y celdas de marcas).
- Responsive: verificá 375px, 768px y 1440px con el navegador.
- Todos los CTA "Consultar" abren wa.me/<NUMERO> con texto precargado
  "Hola, me interesa <modelo>".
- Botón flotante de WhatsApp abajo a la derecha.
- SEO básico: title, description, og:image, favicon.
```

## Checklist antes de publicar
- [ ] Reemplazar 5491100000000 por el WhatsApp real
- [ ] Dirección y horarios reales en "Vení al local"
- [ ] Fotos reales en /public/autos (mismo encuadre, fondo limpio)
- [ ] vehiculos.json cargado con el stock real
- [ ] Probar en el celular
- [ ] Deploy en Vercel + dominio propio
