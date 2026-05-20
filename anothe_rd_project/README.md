# ANOTHE.RD — Sitio Web v2.0

Proyecto web modular para el fotógrafo y filmmaker ANOTHE.RD.

## Estructura de carpetas

```
anothe_rd_project/
│
├── index.html                  ← Página principal (Hero + Nosotros + Servicios)
│
├── pages/
│   ├── portfolio.html          ← Página de Portafolio
│   └── contact.html            ← Página de Contacto
│
├── css/
│   ├── global.css              ← Variables, reset, cursor, nav, footer, WhatsApp bubble
│   ├── home.css                ← Estilos Hero, About, Services
│   ├── portfolio.css           ← Estilos grid portafolio, filtros, tiles sociales
│   └── contact.css             ← Estilos formulario, canales de contacto
│
├── js/
│   └── main.js                 ← Cursor, preloader, nav, reveal, filtros, form
│
├── images/
│   ├── hero-portrait.jpg       ← Foto principal hero (3:4 portrait)
│   ├── about-portrait.jpg      ← Foto "Nosotros" (4:5)
│   ├── portfolio/              ← Fotos del portafolio
│   │   ├── videoclip-nocturno.jpg
│   │   ├── street-soul.jpg
│   │   ├── neon-face.jpg
│   │   ├── reel-01.jpg
│   │   ├── bts-making-of.jpg
│   │   ├── covershot.jpg
│   │   ├── urban-layer.jpg
│   │   ├── cemento.jpg
│   │   ├── reel-02.jpg
│   │   └── crew-shot.jpg
│   └── og-image.jpg            ← Open Graph (1200x630) para redes sociales
│
└── videos/
    └── hero-reel.mp4           ← Video de fondo del Hero (loop, muted)
                                   Resolución recomendada: 1920x1080 o 1280x720
                                   Duración ideal: 15–30 segundos
                                   Tamaño máximo recomendado: 8 MB

```

## Imágenes recomendadas

Todas las imágenes usan Pexels como fallback hasta que agregues tus propias fotos.
Para reemplazarlas, actualiza la ruta `src` en el HTML correspondiente:

- `images/hero-portrait.jpg`  → Retrato vertical 3:4, moda urbana o nocturno
- `images/about-portrait.jpg` → Retrato 4:5, luz neón o cinematográfica
- `images/portfolio/*.jpg`    → Reemplaza cada imagen según la categoría

## Video del Hero

Coloca tu reel/clip de edición rápida en `videos/hero-reel.mp4`.
Formatos soportados: MP4 (H.264), WebM.
Incluye también un poster (imagen estática) en `images/hero-poster.jpg`.

Para comprimir el video sin perder calidad usa HandBrake o FFmpeg:
```
ffmpeg -i reel-original.mp4 -vcodec libx264 -crf 23 -preset medium -acodec aac -b:a 128k videos/hero-reel.mp4
```

## WhatsApp

El número configurado es: **+52 1 221 176 1398**
El link de WhatsApp usa: `https://wa.me/522211761398`

Para cambiar el mensaje predeterminado, edita el parámetro `?text=` en los archivos HTML.

## Paleta de colores

| Variable        | Valor     | Uso                          |
|-----------------|-----------|------------------------------|
| `--red`         | `#8a0303` | Blood Red base               |
| `--red-bright`  | `#c40404` | Acento, hover, glows         |
| `--cyan`        | `#00f0ff` | Electric Blue neón           |
| `--black`       | `#030305` | Fondo principal              |
| `--deep`        | `#07070f` | Fondo secciones alternas     |
| `--white`       | `#f0f0f8` | Texto principal              |

## Tipografía

- **Display**: Bebas Neue — Títulos y display
- **Mono**: Space Mono — Labels, badges, nav
- **Body**: DM Sans — Texto corrido

## Cómo agregar un nuevo proyecto al portafolio

En `pages/portfolio.html`, copia uno de los bloques `.portfolio-item` y actualiza:
- `data-cat` → `video`, `foto` o `reel`
- `data-type` → `video` o `photo` (para el cursor)
- El `src` de `<img class="p-bg">`
- El `.p-name`, `.p-cat`, `.p-sub`, `.p-tech`, `.p-social`

Para cambiar las proporciones en el grid, ajusta la clase `.p-item-N` y la
regla en `portfolio.css`.
