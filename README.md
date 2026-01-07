# Vinyl Player - Reproductor Musical Retro

Un reproductor de música con interfaz visual de tocadiscos animado, diseñado con estética synthwave/neon. Reproduce archivos de audio locales con todas las funcionalidades de un reproductor moderno.

![Vinyl Player Preview](CleanShot%202026-01-07%20at%2012.23.42@2x.png)

## Características

### Reproducción de Audio
- Reproduce archivos MP3 locales
- Controles de reproducción: Play/Pause, Next, Previous
- Barra de progreso interactiva con funcionalidad de seek
- Control de volumen con slider y botón de mute
- Auto-avance a la siguiente canción al finalizar

### Visualización de Vinilo
- Disco de vinilo animado que gira durante la reproducción
- Carátula del álbum en el centro con borde rosa neón y efecto glow
- Brazo de aguja (tonearm) animado que se posiciona sobre el disco al reproducir
- Animaciones suaves y realistas con transiciones CSS

### Gestión de Playlist
- Lista de reproducción completa
- Sección "UP NEXT" mostrando próximas canciones
- Navegación por click en cualquier canción
- Modo Shuffle (reproducción aleatoria)
- Modos de Repeat: None, All (repetir todas), One (repetir una)

### Atajos de Teclado
- **Espacio / K**: Play/Pause
- **Flecha Derecha**: Siguiente canción
- **Flecha Izquierda**: Canción anterior
- **Flecha Arriba**: Subir volumen
- **Flecha Abajo**: Bajar volumen
- **M**: Activar/Desactivar mute

### Diseño Responsive
- Adaptado para desktop, tablet y móvil
- Interfaz optimizada para diferentes tamaños de pantalla
- Controles touch-friendly en dispositivos móviles

## Tech Stack

- **React 18** - Librería de UI
- **Vite 6** - Build tool y dev server
- **CSS puro** - Todas las animaciones y estilos (sin librerías externas)
- **HTML5 Audio API** - Reproducción de audio nativa
- **Arquitectura basada en hooks** - Código modular y reutilizable

## Instalación

### Prerequisitos
- Node.js 16+ y npm

### Pasos

1. **Clonar o descargar el proyecto**
```bash
cd tocadiscos
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Agregar archivos de audio e imágenes**

Necesitas agregar tus propios archivos de audio (MP3) y carátulas de álbum. Consulta el archivo `AUDIO_ASSETS_GUIDE.md` para instrucciones detalladas sobre dónde obtener contenido libre de derechos.

Estructura requerida:
```
public/
├── audio/
│   ├── neon-nights.mp3
│   ├── midnight-city.mp3
│   ├── electric-dreams.mp3
│   ├── retrowave.mp3
│   └── synthwave-sunset.mp3
└── images/
    ├── digital-sunrise.jpg
    ├── midnight-collection.jpg
    └── default-cover.jpg
```

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/`

5. **Construir para producción**
```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

6. **Preview de producción**
```bash
npm run preview
```

## Uso

### Reproducción Básica
1. Haz click en el botón de Play (central) para comenzar la reproducción
2. Usa los botones Previous/Next para navegar entre canciones
3. Ajusta el volumen con el slider de la derecha
4. Click en la barra de progreso para saltar a cualquier punto de la canción

### Características Avanzadas
- **Shuffle**: Click en el botón de shuffle para activar reproducción aleatoria
- **Repeat**: Click en el botón de repeat para ciclar entre modos (None → All → One)
- **Selección de canción**: Click en cualquier canción de la lista "UP NEXT"

### Indicadores Visuales
- Badge **"PLAYING"** en la esquina superior derecha cuando hay reproducción activa
- Botones activos (shuffle, repeat, play) se iluminan en rosa neón
- El vinilo gira continuamente durante la reproducción
- El brazo de aguja se posiciona sobre el disco automáticamente

## Estructura del Proyecto

```
tocadiscos/
├── public/                      # Assets estáticos
│   ├── audio/                  # Archivos MP3
│   └── images/                 # Carátulas de álbum
├── src/
│   ├── components/             # Componentes React
│   │   ├── Header/            # Logo y status badge
│   │   ├── VinylPlayer/       # Contenedor principal
│   │   │   ├── VinylDisc/    # Disco, carátula, brazo
│   │   │   └── TrackInfo/    # Info de canción y progreso
│   │   ├── Controls/          # Controles de reproducción
│   │   └── Playlist/          # Lista de reproducción
│   ├── data/
│   │   └── tracks.js          # Metadata de canciones
│   ├── hooks/                 # Custom React Hooks
│   │   ├── useAudioPlayer.js  # Lógica del reproductor
│   │   ├── usePlaylist.js     # Gestión de playlist
│   │   └── useKeyboardShortcuts.js  # Atajos de teclado
│   ├── utils/                 # Funciones utilitarias
│   │   ├── formatTime.js      # Formateo de tiempo MM:SS
│   │   └── shuffleArray.js    # Aleatorizar array
│   ├── App.jsx                # Componente raíz
│   ├── App.css                # Estilos globales
│   ├── index.css              # Variables CSS y reset
│   └── main.jsx               # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Personalización

### Cambiar Canciones

Edita el archivo `src/data/tracks.js`:

```javascript
export const TRACKS = [
  {
    id: 1,
    title: "Tu Canción",
    artist: "Tu Artista",
    album: "Tu Álbum",
    year: 2024,
    duration: 240,  // en segundos
    audioUrl: "/audio/tu-cancion.mp3",
    artworkUrl: "/images/tu-imagen.jpg"
  },
  // ... más canciones
]
```

### Cambiar Colores

Edita las variables CSS en `src/index.css`:

```css
:root {
  --color-accent-primary: #FF3366;  /* Color principal */
  --color-bg-primary: #1a1a1a;      /* Fondo */
  /* ... más variables */
}
```

### Modificar Animaciones

Las animaciones están en:
- `src/components/VinylPlayer/VinylDisc/VinylDisc.css` - Rotación del vinilo y brazo
- `src/components/Header/Header.css` - Pulsación del badge "PLAYING"
- `src/components/Controls/Controls.css` - Hover de botones

## Performance

### Optimizaciones Implementadas
- Animaciones CSS usando `transform` (GPU-accelerated)
- `useCallback` para evitar re-renders innecesarios
- Preload solo de metadata, no del archivo completo
- Lazy loading de imágenes con fallback

### Recomendaciones para Archivos
- **Audio**: MP3 a 128-192kbps (equilibrio calidad/tamaño)
- **Imágenes**: JPG/PNG 500x500px a 1000x1000px
- Comprimir imágenes para web antes de usar

## Accesibilidad

- Todos los botones son navegables con teclado (Tab)
- ARIA labels en todos los controles
- Indicadores de focus visibles
- Tamaño mínimo de botones: 44x44px (touch-friendly)
- Soporte completo de keyboard shortcuts

## Browser Compatibility

Funciona en todos los navegadores modernos que soporten:
- HTML5 Audio API
- CSS Grid y Flexbox
- CSS Animations y Transitions
- ES6+ JavaScript

Testeado en:
- Chrome/Edge (Chromium) 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Licencia

Este proyecto es de código abierto. Puedes usarlo, modificarlo y distribuirlo libremente.

**Importante**: Si usas assets de audio o imágenes de terceros, asegúrate de verificar y cumplir con sus respectivas licencias.

## Créditos

### Diseño
- Mockup e inspiración visual: Estética Synthwave/Retrowave
- Paleta de colores: Rosa neón (#FF3366) y tonos oscuros

### Audio Assets
Para obtener música libre de derechos, consulta:
- [Pixabay Music](https://pixabay.com/music/)
- [Free Music Archive](https://freemusicarchive.org/)
- [Incompetech](https://incompetech.com/music/)

### Imágenes
Para carátulas de álbum:
- [Unsplash](https://unsplash.com/)
- [Pexels](https://www.pexels.com/)

## Roadmap Futuro

Posibles mejoras:
- [ ] Visualizador de audio (spectrum analyzer)
- [ ] Drag & drop para reordenar playlist
- [ ] Importar archivos desde el sistema local
- [ ] Persistencia de estado con LocalStorage
- [ ] Temas de color alternativos
- [ ] Soporte para formatos adicionales (FLAC, WAV)
- [ ] Ecualizador
- [ ] Letras de canciones sincronizadas

## Soporte

Si encuentras algún bug o tienes sugerencias, por favor abre un issue o contribuye con un pull request.

---

Desarrollado con ♥ usando React y CSS puro.
Disfruta de tu música con estilo retro.
