export const github = "https://github.com/Sinhuetl26";
export const linkedin =
  "https://www.linkedin.com/in/sinhue-buenrostro-504302320/";
const brisa = github + "/Brisa";
const pos = github + "/pos-barberia-saas";
const color = github + "/Nucleo-Cromatico";
const pr = "https://github.com/overlayeddev/overlayed/pull/317";
export type Project = {
  slug: string;
  name: string;
  status: string;
  tech: string;
  intro: string;
  question: string;
  sections: [string, string][];
  links: [string, string][];
};
export const projects: Project[] = [
  {
    slug: "brisa",
    name: "Brisa",
    status: "Aplicación publicada",
    tech: "C# · WPF · Windows",
    intro:
      "Una cola para descargar audio y video, elegir pistas y seguir varias descargas a la vez.",
    question:
      "¿Qué queda de una cola si la aplicación se cierra a mitad de una escritura?",
    sections: [
      [
        "Guardar sin perder la última copia",
        "Una lista de reproducción puede contener muchos elementos. Brisa serializa el estado en JSON y escribe primero en un archivo temporal. Después de forzar la escritura a disco con Flush(true), usa File.Replace para conservar la versión anterior. En el primer guardado basta con mover el archivo.",
      ],
      [
        "Cuando falla la lectura",
        "Al abrir, QueueStore intenta leer el archivo principal y luego su respaldo. Si ambos fallan, crea una cola vacía. Si el principal estaba dañado, el siguiente reemplazo lo aparta con un nombre distinto para proteger la copia válida.",
      ],
      [
        "Límites y pruebas",
        "El almacén fija un máximo de 32 MiB y 50 000 elementos. Guardar la cola permite recuperar su estructura, pero el progreso de cada archivo también depende del descargador y del servidor de origen. El banco de pruebas de Windows comprueba que, con un límite de una descarga, la segunda permanezca en espera.",
      ],
      [
        "Entrega",
        "La versión para Windows x64 puede usarse en modo portátil. La primera ejecución requiere conexión para preparar los componentes de descarga.",
      ],
    ],
    links: [
      ["Versiones para Windows", brisa + "/releases"],
      ["Persistencia en C#", brisa + "/blob/main/codigo/QueueStore.cs#L39-L84"],
      ["Pruebas de la cola", brisa + "/blob/main/codigo/pruebas/Test.cs"],
      ["Repositorio", brisa],
    ],
  },
  {
    slug: "overlayed",
    name: "Overlayed",
    status: "PR #317 abierta",
    tech: "Rust · TypeScript · Win32",
    intro:
      "Un filtro opcional para que la superposición aparezca solo cuando un juego elegido está en primer plano.",
    question: "¿Cómo reconocer un juego activo sin intervenir en su proceso?",
    sections: [
      [
        "De una preferencia a una regla",
        "En la pestaña Games se puede elegir una aplicación en ejecución o escribir el nombre del ejecutable. Con el filtro activo, una lista vacía oculta la interfaz. Si se desactiva, vuelve el comportamiento habitual y el hilo de detección queda en espera.",
      ],
      [
        "Identificar la ventana",
        "El código Rust consulta metadatos de ventana y proceso con Win32. Si no puede leer la ruta del ejecutable, busca el nombre en una instantánea de procesos. No necesita inyectar código en el juego ni leer su memoria.",
      ],
      [
        "Evitar consultas repetidas",
        "El hilo espera hasta 250 ms entre comprobaciones. Mantener en caché una búsqueda alternativa reduce trabajo cuando el foco es estable. Cambiar de ventana o perder el proceso invalida esa información. El intervalo introduce una pequeña demora y no garantiza una latencia máxima.",
      ],
      [
        "Validación y alcance",
        "Las pruebas en Rust cubren cambios de foco, búsquedas fallidas y procesos terminados. Probé la función con VALORANT en Windows 11 y repetí la comprobación tras actualizar la rama. La propuesta sigue en revisión y se limita a Windows. En la PR documenté la asistencia de Codex y ChatGPT.",
      ],
    ],
    links: [
      ["Discusión de la PR", pr],
      ["Cambios y pruebas", pr + "/files"],
      [
        "Código Rust",
        github +
          "/overlayed/blob/c7db583ee6656cff357589d6e17f8cfa132c11dd/apps/desktop/src-tauri/src/games.rs",
      ],
      ["Ejecución de CI", github + "/overlayed/actions/runs/51783789168"],
    ],
  },
  {
    slug: "nucleo",
    name: "Núcleo Cromático",
    status: "Exposición académica",
    tech: "React · TypeScript · Vite",
    intro:
      "Una exposición interactiva que traduce los canales de luz de una pantalla a tono, saturación y valor.",
    question: "¿Cómo enseñar un algoritmo de color mientras cambia la imagen?",
    sections: [
      [
        "Un estado para dos representaciones",
        "La exposición mantiene tres intensidades entre 0 y 255. Tanto los controles como las muestras predefinidas cambian esa misma terna. La vista calcula HSV al renderizar para que la muestra y las cifras siempre describan el mismo color.",
      ],
      [
        "Seguir un ejemplo",
        "Con RGB (64, 128, 192), el máximo es 192 y la diferencia con el mínimo es 128. El azul determina el sector del tono. La fórmula da 210°, una saturación de 128 / 192 y un valor de 192 / 255. La interfaz redondea a 67 % y 75 %.",
      ],
      [
        "El borde de la escala",
        "Cuando los tres canales coinciden, la diferencia es cero y el tono queda indefinido. La exposición muestra 0° por convenio. Para el negro evita dividir entre cero y devuelve saturación cero. El laboratorio de esta página reproduce el cálculo y permite comprobar ambos casos.",
      ],
    ],
    links: [
      ["Abrir la exposición", "https://nucleo-cromatico.vercel.app/"],
      [
        "Función getHsv",
        color + "/blob/main/client/src/pages/Home.tsx#L124-L142",
      ],
      ["Repositorio", color],
    ],
  },
  {
    slug: "systech",
    name: "Systech Studio",
    status: "Prototipo",
    tech: "React · Node.js · Prisma",
    intro:
      "Un punto de venta para barberías que conecta citas, comisiones, inventario y cortes de caja.",
    question: "¿Qué parte de un cobro corresponde al barbero?",
    sections: [
      [
        "Separar el cobro de la comisión",
        "La ruta de venta llama a calculateSaleTotals antes de registrar los movimientos. El cálculo separa servicios y productos para aplicarles tasas distintas. La propina afecta al cobro final y se registra por separado.",
      ],
      [
        "Un caso del banco de pruebas",
        "El ejemplo combina $250 en servicios y $220 en productos. Con tasas del 50 % y 10 %, las comisiones son $125 y $22. Se esperan $147 de comisión y un total de $520 al sumar $50 de propina. Son datos de prueba.",
      ],
      [
        "Una transacción para varios registros",
        "La operación agrupa venta, partidas, actualización de existencias y movimientos de inventario en una transacción de Prisma. Si una escritura falla y lanza una excepción, la transacción puede revertirse completa.",
      ],
      [
        "Antes de usarlo en una barbería",
        "La ruta lee existencias y escribe el nuevo saldo calculado. Verificar dos cajas que venden simultáneamente la última unidad requiere una prueba con una base de datos compartida y su nivel de aislamiento real. El alcance actual es un prototipo sin validación comercial.",
      ],
    ],
    links: [
      [
        "Ruta de venta",
        pos + "/blob/main/apps/api/src/routes/pos.routes.ts#L57-L155",
      ],
      [
        "Prueba de comisiones",
        pos +
          "/blob/main/scripts/test_phase1_financial_and_concurrency.js#L70-L87",
      ],
      ["Repositorio", pos],
    ],
  },
];
