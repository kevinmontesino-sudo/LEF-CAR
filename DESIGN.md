# DESIGN.md — LEF-CAR

## Referencia visual
Inspirado en landroverargentina.com. Minimalismo absoluto: mucho blanco,
tipografía en mayúsculas con tracking amplio, cero decoración innecesaria.
El archivo `lefcar.html` es la fuente de verdad del diseño. NO desviarse de él.

## Paleta (usar EXACTAMENTE estos valores)
- Tinta / texto principal: #1a1f24
- Texto secundario: #6b7075
- Líneas divisorias: #e4e4e4
- Fondo alternado de secciones: #f6f6f6
- Botón oscuro: #0c121c (hover #2a3442)
- Negro puro para hero y sección Marcas: #000
- NO usar ningún otro color. NO usar dorado, azul, verde salvo el verde
  oficial de WhatsApp (#25D366) si se agrega botón flotante.

## Tipografía
- Única fuente: Archivo (Google Fonts), pesos 400/500/700/800.
- Títulos de vehículo: 800, uppercase, letter-spacing .06em.
- Títulos de sección hero/marcas: 500, uppercase, letter-spacing .3em+.
- Botones y nav: 700, uppercase, 10–12px, letter-spacing .12–.22em.
- Texto descriptivo: 400, 13–15px.

## Layout
- Nav fija blanca 76px, logo LEF-CAR centrado en óvalo, links a los lados.
- Hero: 100vh negro, 3 paneles verticales (0 KM / USADOS / MARCAS),
  nombre + botón blanco chico "CONOCÉ MÁS".
- Fichas de vehículo: grid 44%/51%, texto izquierda, imagen derecha
  (rectángulo plano, SIN border-radius), secciones alternando blanco/#f6f6f6,
  separadas por línea 1px.
- Contenido por vehículo: nombre, UNA línea de tagline, MÁXIMO 3 bullets,
  un botón "→ CONSULTAR". Nada más. El minimalismo es la regla número 1.
- Catálogo agrupado por marca con etiqueta chica gris uppercase.
- Sección Marcas: fondo negro, grilla 5×2 de nombres con borde fino.
  Marcas (en este orden): Jeep, Renault, Chevrolet, Nissan, BAIC,
  Volkswagen, Toyota, Chery, Fiat, RAM.
- Cierre: "VENÍ AL LOCAL" con dirección y botones WhatsApp / Cómo llegar.

## Reglas para el agente
- Leer este archivo y lefcar.html antes de generar cualquier UI.
- No agregar sombras, gradientes, border-radius ni animaciones complejas.
- Transiciones solo: opacity/background .2-.3s y scale(1.05) en hovers.
- Mobile-first: hero apila en columna, fichas apilan imagen arriba.
- Todo CTA de vehículo abre WhatsApp con mensaje precargado del modelo.
- Los datos de vehículos viven en un solo archivo de datos (vehiculos.json
  o similar). Nunca hardcodear autos en los componentes.
