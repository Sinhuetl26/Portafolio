# Sinhue Buenrostro · Portafolio

**[Visitar el portafolio](https://sinhue-buenrostro.vercel.app/)** · [GitHub](https://github.com/Sinhuetl26) · [LinkedIn](https://www.linkedin.com/in/sinhue-buenrostro-504302320/)

[![CI](https://github.com/Sinhuetl26/Portafolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Sinhuetl26/Portafolio/actions/workflows/ci.yml)

Estudio Ingeniería en Sistemas Computacionales en el Tec de Colima. Desarrollo aplicaciones para Windows y la web. En este sitio explico cómo resolví problemas concretos, qué probé y qué queda pendiente en cada proyecto.

## Casos de estudio

| Proyecto | Decisión técnica | Evidencia |
| --- | --- | --- |
| [Brisa](https://sinhue-buenrostro.vercel.app/proyectos/brisa/) | Recuperar una cola de descargas si se interrumpe la escritura en disco. | [Implementación en C#](https://github.com/Sinhuetl26/Brisa/blob/v1.2.1/src/Brisa/QueueStore.cs) y [versiones publicadas](https://github.com/Sinhuetl26/Brisa/releases) |
| [Overlayed](https://sinhue-buenrostro.vercel.app/proyectos/overlayed/) | Identificar la ventana activa en Windows y filtrar la superposición por ejecutable. | [Propuesta y pruebas en Rust](https://github.com/overlayeddev/overlayed/pull/317) |
| [Núcleo Cromático](https://sinhue-buenrostro.vercel.app/proyectos/nucleo/) | Derivar HSV de tres canales RGB y tratar los casos sin saturación. | [Exposición interactiva](https://nucleo-cromatico.vercel.app/) y [código](https://github.com/Sinhuetl26/Nucleo-Cromatico) |
| [Systech Studio](https://sinhue-buenrostro.vercel.app/proyectos/systech/) | Calcular comisiones por tipo de venta y agrupar operaciones de inventario. | [Prototipo de punto de venta](https://github.com/Sinhuetl26/pos-barberia-saas) |

<details>
<summary>Capturas de escritorio y móvil</summary>

<img src="docs/screens/inicio1440.jpg" width="64%" alt="Portada y selección de proyectos en escritorio"> <img src="docs/screens/inicio390.jpg" width="28%" alt="Portafolio en pantalla móvil">

</details>

## Desarrollo

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test
npm run build      # exportación estática en out/
npm run e2e        # requiere: npx playwright install chromium
```

## Licencia

MIT © 2026 Sinhue Buenrostro. Ver [LICENSE](LICENSE).
