# Sinhue Buenrostro · Portafolio

**[Visitar el portafolio](https://sinhue-buenrostro.vercel.app/)** · [GitHub](https://github.com/Sinhuetl26) · [LinkedIn](https://www.linkedin.com/in/sinhue-buenrostro-504302320/)

Estudio Ingeniería en Sistemas Computacionales en el Tec de Colima. Desarrollo aplicaciones para Windows y la web. En este sitio explico cómo resolví problemas concretos, qué probé y qué queda pendiente en cada proyecto.

## Casos de estudio

| Proyecto | Decisión técnica | Evidencia |
| --- | --- | --- |
| [Brisa](https://sinhue-buenrostro.vercel.app/proyectos/brisa/) | Recuperar una cola de descargas si se interrumpe la escritura en disco. | [Implementación en C#](https://github.com/Sinhuetl26/Brisa/blob/main/codigo/QueueStore.cs) y [versiones publicadas](https://github.com/Sinhuetl26/Brisa/releases) |
| [Overlayed](https://sinhue-buenrostro.vercel.app/proyectos/overlayed/) | Identificar la ventana activa en Windows y filtrar la superposición por ejecutable. | [Propuesta y pruebas en Rust](https://github.com/overlayeddev/overlayed/pull/317) |
| [Núcleo Cromático](https://sinhue-buenrostro.vercel.app/proyectos/nucleo/) | Derivar HSV de tres canales RGB y tratar los casos sin saturación. | [Exposición interactiva](https://nucleo-cromatico.vercel.app/) y [código](https://github.com/Sinhuetl26/Nucleo-Cromatico) |
| [Systech Studio](https://sinhue-buenrostro.vercel.app/proyectos/systech/) | Calcular comisiones por tipo de venta y agrupar operaciones de inventario. | [Prototipo de punto de venta](https://github.com/Sinhuetl26/pos-barberia-saas) |

<details>
<summary>Capturas de escritorio y móvil</summary>

<img src="docs/screens/inicio1440.jpg" width="64%" alt="Portada y selección de proyectos en escritorio"> <img src="docs/screens/inicio390.jpg" width="28%" alt="Portafolio en pantalla móvil">

</details>

## Desarrollo local

Se necesita Node.js 24 con npm.

```bash
git clone https://github.com/Sinhuetl26/Portafolio.git
cd Portafolio
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para comprobar la versión de producción, detén el servidor de desarrollo y ejecuta lo siguiente.

```bash
npm run build
npm run preview
```

La vista local está en [127.0.0.1:4173](http://127.0.0.1:4173/). El servidor sirve la carpeta generada `out/`, que se excluye de Git.

## Arquitectura

El sitio usa Next.js 16 con App Router, React 19 y TypeScript. Next.js genera una página por proyecto durante la compilación. La navegación y los casos se alimentan de la misma colección de datos.

- [Datos de los proyectos](data/projects.ts) contiene los textos, fuentes, tecnologías y orden de navegación.
- [Ruta de cada caso](app/proyectos/%5Bslug%5D/page.tsx) genera las páginas y sus metadatos.
- [Componentes](components/) reúne las ilustraciones, el reproductor y el laboratorio. [Lab.tsx](components/Lab.tsx) gestiona los controles interactivos y [hsv.ts](data/hsv.ts) realiza el cálculo.
- [Estilos](app/globals.css) incluye la adaptación a pantallas pequeñas y la preferencia de movimiento reducido.

Para añadir un caso, agrega una entrada con un slug único en `data/projects.ts`, define su recurso visual en `components/Art.tsx` y actualiza el recorrido en `tests/browser.mjs`.

## Pruebas

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run e2e
```

Las [pruebas unitarias](tests/color.mjs) cubren seis conversiones RGB a HSV. El [recorrido de Playwright](tests/browser.mjs) prueba cinco anchos entre 320 y 1440 px, navegación por teclado, reproducción de video, cambios de color y la página 404. Ejecuta axe en dos tamaños y guarda capturas en `docs/screens/`. Para usar otro Chromium, define la variable de entorno `CHROME` con la ruta del ejecutable.

## Despliegue y créditos

El sitio está alojado en Vercel. El despliegue se hizo directamente desde los archivos del proyecto. La configuración actual conserva `noindex, nofollow` en [los metadatos](app/layout.tsx) y [las cabeceras](vercel.json). El sitio es público y se puede compartir por enlace.

La portada se generó con [Python, NumPy y Pillow](docs/silk.py). El video y su fotograma provienen de la [demostración de Brisa](https://github.com/Sinhuetl26/Brisa/blob/main/docs/brisa-demo-oscuro.gif). Las miniaturas originales son de Alanthebox y YdelaT (CC0) y Ometecuhtli (dominio público). Las capas de Overlayed y el recibo de Systech son ilustraciones. La fuente Geist se distribuye bajo [SIL Open Font License 1.1](docs/Geist-LICENSE.txt).
