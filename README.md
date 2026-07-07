# Arepitas Nuevo Chimbote — Carta Digital Premium

Carta digital interactiva construida con **React + Vite + Tailwind CSS + Framer Motion + GSAP + lucide-react**.

Incluye:
- Pantalla inicial con logo, brasas sutiles animadas y botón "Ver Carta"
- Carga inicial elegante (loader con logo)
- Navegación de categorías horizontal tipo Netflix, con scroll suave animado por GSAP
- Transición grande y distinta por categoría al cambiar (zoom + humo, slide-up, reveal, burbujas, etc.)
- Fondo ambiental que cambia sutilmente según la categoría (brasas, humo, cálido, naranja oscuro, burbujas)
- Tarjetas de producto premium con fade/zoom/slide-up al aparecer (una sola vez) y tilt 3D al pasar el mouse
- Etiquetas ⭐ Más vendido / 🔥 Nuevo / 👨‍🍳 Recomendado
- Modal de producto con foto grande, tilt 3D, galería deslizable, ingredientes y fondo desenfocado
- Buscador con autocompletado en tiempo real sobre todos los platos
- Selector de idioma Español / English
- Modo claro y oscuro (oscuro por defecto)
- Botón de compartir con enlace + código QR generado al vuelo
- Diseño 100% responsive, pensado primero para celular

## Paleta de colores (ya configurada en `tailwind.config.js`)

| Uso | Color | Hex |
|---|---|---|
| Fondo | Negro carbón | `#121212` |
| Principal | Amarillo dorado | `#F4B400` |
| Secundario | Naranja cálido | `#F57C00` |
| Acento | Rojo | `#D62828` |
| Texto | Blanco crema | `#F8F5F0` |

## Cómo correrlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 18 o más reciente.

```bash
npm install
npm run dev
```

Abre la URL que te muestra la terminal (normalmente `http://localhost:5173`).

Para generar la versión de producción:

```bash
npm run build
npm run preview   # para probar localmente el resultado final
```

Esto genera una carpeta `dist/` con la carta lista para subir a cualquier hosting.

## Cómo agregar, editar o quitar platos (sin tocar el diseño)

Todo el contenido vive en **`src/data/menu.js`**. Ese es el único archivo que necesitas tocar día a día:

```js
{
  id: 'burg-clasica',
  name: { es: 'Clásica', en: 'Classic' },
  desc: { es: '...', en: '...' },
  price: 8,
  image: '/images/burg-clasica.jpg',
  ingredients: { es: ['Carne 110gr', 'Pan artesanal'], en: ['Beef patty 110gr', 'Artisan bun'] },
  tags: ['bestseller'],       // opcional: 'bestseller' | 'new' | 'chef'
  people: { es: '2 personas', en: '2 people' }, // opcional, para combos familiares
  gallery: ['/images/foto1.jpg', '/images/foto2.jpg'], // opcional, para varias fotos
}
```

- Para **agregar un plato**: copia un objeto existente dentro de su categoría y cambia los datos.
- Para **quitar un plato**: borra su objeto.
- Para **agregar una categoría nueva**: agrégala en el arreglo `CATEGORIES` (arriba del archivo) y crea su lista de productos en `PRODUCTS` con el mismo `id`.
- Los textos de la interfaz (botones, mensajes) están en **`src/data/translations.js`**.

## Cómo poner tus propias fotos

Coloca tus fotos dentro de `public/images/` con estos nombres exactos (o cambia las rutas dentro de `menu.js` si prefieres otros nombres). Mientras no subas las fotos reales, cada plato muestra automáticamente un fondo elegante con el emoji de su categoría — la carta nunca se ve rota.

**Fotos de portada por categoría** (se usan en la transición grande):
```
hero-hamburguesas.jpg   hero-perros.jpg       hero-pepitos.jpg
hero-arepas.jpg         hero-cachapas.jpg     hero-alitas.jpg
hero-salchipapas.jpg    hero-bebidas.jpg      hero-parrillas.jpg
hero-tequenos.jpg
```

**Fotos de cada plato** — revisa `src/data/menu.js`, cada producto tiene su propio campo `image` con el nombre de archivo esperado (por ejemplo `burg-clasica.jpg`, `alitas-bbq.jpg`, `cachapa-tresquesos.jpg`, etc.)

Recomendación: fotos cuadradas o 4:3, mínimo 1000px de ancho, buena luz, fondo oscuro o neutro para que combinen con la carta.

## Publicar la carta (dominio propio o gratis)

**Opción recomendada — Vercel o Netlify (gratis, un clic):**
1. Sube este proyecto a un repositorio de GitHub.
2. Entra a [vercel.com](https://vercel.com) o [netlify.com](https://netlify.com), conecta tu cuenta de GitHub e importa el repositorio.
3. Ambos detectan automáticamente que es un proyecto Vite — no necesitas configurar nada.
4. En un par de minutos tendrás una URL pública (y puedes conectar tu propio dominio después).

**Opción GitHub Pages:**
1. Corre `npm run build`.
2. Sube el contenido de la carpeta `dist/` a la rama `gh-pages` de tu repositorio (o usa la acción `peaceiris/actions-gh-pages`).
3. Si tu sitio vive en `usuario.github.io/nombre-repo/`, cambia en `vite.config.js` la línea `base: './'` — ya está lista para funcionar en subcarpetas tal como está.

## Compartir con QR

El botón de compartir (ícono en la esquina superior) genera un QR apuntando a la URL actual de la página — perfecto para imprimir en la mesa o el local. Cuando publiques la carta en su dominio final, el QR y el enlace copiado usarán automáticamente esa URL.

## Estructura del proyecto

```
src/
  data/
    menu.js            ← categorías y productos (edítalo libremente)
    translations.js    ← textos de la interfaz en ES/EN
  context/
    AppContext.jsx      ← idioma + tema (claro/oscuro), compartido en toda la app
  components/
    Loader.jsx           Hero.jsx            Header.jsx
    CategoryNav.jsx       CategoryIntro.jsx   ProductGrid.jsx
    ProductCard.jsx       ProductModal.jsx    SearchBar.jsx
    ShareModal.jsx        AmbientParticles.jsx DishImage.jsx
  App.jsx               ← conecta todo el flujo (loader → hero → carta)
```

Cada componente tiene una sola responsabilidad, así que puedes modificar una parte (por ejemplo, el modal) sin arriesgar romper otra.
