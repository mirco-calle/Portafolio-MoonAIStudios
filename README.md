# Video Editor Portfolio - React SPA

Un portafolio moderno para un editor de video construido con **React**, **Vite** y **Tailwind CSS**.

## 🚀 Características

- **SPA (Single Page Application)**: Navegación fluida sin recargas de página
- **Tema Oscuro/Claro**: Soporte completo para modo oscuro con Tailwind CSS
- **Responsive**: Diseño completamente responsivo para móvil, tablet y desktop
- **Performance**: Optimizado con Vite para carga rápida
- **Modern Stack**: React 18, Vite 5, Tailwind CSS 3

## 📁 Estructura del Proyecto

```
.
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Encabezado con navegación
│   │   ├── Hero.jsx            # Sección destacada con video
│   │   ├── Portfolio.jsx       # Grid de trabajos
│   │   ├── PortfolioItem.jsx   # Tarjeta individual de trabajo
│   │   └── BottomNav.jsx       # Navegación inferior
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales con Tailwind
├── index.html                  # HTML principal
├── vite.config.js             # Configuración de Vite
├── tailwind.config.js         # Configuración de Tailwind CSS
├── postcss.config.js          # Configuración de PostCSS
└── package.json               # Dependencias del proyecto
```

## 🛠️ Instalación

Las dependencias ya están instaladas. Para instalarlas nuevamente:

```bash
npm install
```

## 💻 Desarrollo

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

## 🏗️ Build

Para crear una versión optimizada para producción:

```bash
npm run build
```

Para ver la build en local:

```bash
npm run preview
```

## 🎨 Personalización

### Colores

Los colores se definen en `tailwind.config.js`:

```javascript
colors: {
  primary: "#0d7ff2",
  "background-light": "#f5f7f8",
  "background-dark": "#101922",
  "surface-dark": "#1b2127",
}
```

### Agregar Nuevas Páginas

1. Crear un nuevo componente en `src/components/`
2. Agregarlo al estado `currentPage` en `App.jsx`
3. Agregarlo al menú `BottomNav`

## 📱 Páginas Disponibles

- **Work**: Portfolio principal con grid de trabajos
- **About**: Página de información (plantilla lista)
- **Services**: Página de servicios (plantilla lista)
- **Contact**: Página de contacto (plantilla lista)

## 🌙 Tema Oscuro

El tema oscuro se activa automáticamente. Haz clic en el ícono de tema en el header para cambiar entre modo oscuro y claro.

## 📦 Dependencias

- **React**: ^18.2.0
- **Vite**: ^5.0.8
- **Tailwind CSS**: ^3.4.1
- **React Router DOM**: ^6.20.0 (instalado pero no implementado aún)

## ✨ Mejoras Futuras

- [ ] Integrar React Router para navegación más avanzada
- [ ] Agregar página de detalles individual para cada trabajo
- [ ] Implementar reproductor de video
- [ ] Animaciones de scroll
- [ ] Formulario de contacto funcional
- [ ] Integración con backend

## 📄 Licencia

MIT
