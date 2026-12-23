# BlockSuite

Página de inicio de BlockSuite, en castellano, catalán, gallego e inglés. Da acceso a tres herramientas para trabajar con datos mediante bloques, sin registro y sin inteligencia artificial:

- **Blocklytics**: analizar datos (disponible)
- **Blockviz**: visualizar datos (en desarrollo)
- **Blockstory**: crear presentaciones a partir de una pirámide Minto (en desarrollo)

👉 **Abrir la página:** https://vicencfernandez.github.io/blocksuite/

## Cambiar la página

Es una web estática, sin servidor ni dependencias. Para probarla basta con abrir `index.html`.

- **Poner en marcha una herramienta:** en `herramientas.js`, escribe su dirección en `url` y cambia `lista` a `true`.
- **Textos:** en `textos.js`, con las mismas claves en `es`, `ca`, `gl` y `en`.
- **Diseño:** en `portal.css`. Los logos están en `logos/` y la tipografía Manrope en `fuentes/`.

Al publicar cambios en un archivo `.js` o `.css`, cambia también el número `?v=` de todos los archivos en `index.html`. Así los navegadores no mezclan archivos nuevos con copias antiguas guardadas.
