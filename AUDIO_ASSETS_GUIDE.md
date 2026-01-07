# Guía para Obtener Assets de Audio e Imágenes

Este proyecto requiere archivos de audio y artwork para funcionar completamente. A continuación se detallan las fuentes recomendadas para obtener contenido libre de derechos.

## Archivos de Audio Necesarios

Necesitas 5 archivos MP3 en estilo Synthwave/Retrowave/Electronic. Colócalos en la carpeta `public/audio/` con los siguientes nombres:

1. `neon-nights.mp3`
2. `midnight-city.mp3`
3. `electric-dreams.mp3`
4. `retrowave.mp3`
5. `synthwave-sunset.mp3`

### Fuentes Recomendadas (Royalty-Free):

#### 1. Pixabay Music
- URL: https://pixabay.com/music/
- Búsqueda: "synthwave", "retrowave", "electronic"
- Licencia: Uso gratuito sin atribución
- Formato: MP3 disponible

#### 2. Free Music Archive
- URL: https://freemusicarchive.org/
- Filtrar por: Electronic > Synthwave
- Licencia: Verificar licencia individual (muchas son CC0)
- Formato: MP3 y otros formatos

#### 3. Incompetech
- URL: https://incompetech.com/music/
- Secciones: Electronic, Ambient
- Licencia: Creative Commons (requiere atribución)
- Formato: MP3

#### 4. YouTube Audio Library
- URL: https://www.youtube.com/audiolibrary
- Filtrar por género: Electronic
- Licencia: Libre de derechos
- Formato: MP3

### Pasos para Descargar:

1. Visita una de las fuentes anteriores
2. Busca música en estilo synthwave/retrowave (3-5 minutos de duración)
3. Descarga 5 canciones
4. Renombra los archivos según los nombres listados arriba
5. Colócalos en la carpeta `public/audio/`

## Artwork / Carátulas de Álbum

Necesitas 2-3 imágenes cuadradas (500x500px mínimo) para las carátulas de álbum. Colócalas en `public/images/` con los siguientes nombres:

1. `digital-sunrise.jpg`
2. `midnight-collection.jpg`
3. `default-cover.jpg` (opcional, como fallback)

### Fuentes Recomendadas:

#### 1. Unsplash
- URL: https://unsplash.com/
- Búsquedas: "synthwave", "neon", "retro", "80s aesthetic", "vaporwave"
- Licencia: Uso gratuito
- Formato: JPG/PNG

#### 2. Pexels
- URL: https://www.pexels.com/
- Búsquedas similares a Unsplash
- Licencia: Uso gratuito
- Formato: JPG/PNG

#### 3. Crear tus propias con Gradientes
Puedes crear artwork simple usando gradientes:
- Colores: #FF3366 (rosa neón), #6B2FFF (púrpura), #00D9FF (cyan)
- Herramientas: Canva, Figma, o cualquier editor de imágenes
- Tamaño: 500x500px o mayor

## Alternativa Temporal (Para Testing)

Si quieres probar la aplicación inmediatamente sin descargar archivos:

1. La aplicación usa URLs de Unsplash como fallback para las imágenes
2. Para audio, puedes usar URLs de audio públicas temporalmente editando `src/data/tracks.js`

### Ejemplo con URLs públicas:

```javascript
export const TRACKS = [
  {
    id: 1,
    title: "Test Track 1",
    artist: "Test Artist",
    album: "Test Album",
    year: 2024,
    duration: 180,
    audioUrl: "URL_DE_AUDIO_PUBLICA.mp3", // Reemplazar con URL real
    artworkUrl: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500"
  }
]
```

## Verificación

Una vez que hayas colocado los archivos:

```
tocadiscos/
├── public/
│   ├── audio/
│   │   ├── neon-nights.mp3
│   │   ├── midnight-city.mp3
│   │   ├── electric-dreams.mp3
│   │   ├── retrowave.mp3
│   │   └── synthwave-sunset.mp3
│   └── images/
│       ├── digital-sunrise.jpg
│       ├── midnight-collection.jpg
│       └── default-cover.jpg
```

Ejecuta `npm run dev` y la aplicación debería reproducir el audio correctamente.

## Notas Importantes

- Los archivos MP3 deben estar en formato compatible con navegadores (128-256kbps)
- Las imágenes deben ser cuadradas para verse bien en el diseño
- Asegúrate de verificar las licencias si planeas distribuir la aplicación
- El proyecto está configurado para funcionar con archivos locales, sin necesidad de servidor backend
