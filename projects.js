export const spanishProjects = {
  axis: {
    label: "StromStudios · Seguridad en Discord",
    title: "Axis",
    intro: "Axis combina verificación, moderación y registro de acciones para proteger y administrar comunidades de Discord.",
    details: [
      ["Entrada al servidor", "Verificación de miembros y controles para reducir comportamientos abusivos al ingresar."],
      ["Contención y recuperación", "Identifica cambios destructivos y puede revertirlos para recuperar el estado del servidor."],
      ["Privacidad", "Usa señales de identidad seudonimizadas para relacionar actividad sin guardar identificadores sin procesar."],
      ["Trazabilidad", "Registro de auditoría firmado con Ed25519. ONYX aporta la base de correlación de eventos para Axis."],
      ["Despliegue", "El proyecto es de código cerrado y funciona como un clúster distribuido."]
    ],
    links: [["Visitar Axis", "https://axis-bot.app/"], ["Estado del servicio", "https://axis-bot.app/status"]]
  },
  strom: {
    label: "Estudio independiente · Software y juegos",
    title: "StromStudios",
    intro: "Fundé StromStudios en noviembre de 2021. Hyperion se incorporó como cofundador en 2022. El estudio reúne nuestros proyectos de seguridad y mundos multijugador en Roblox.",
    details: [
      ["Axis y ONYX", "Axis lleva la moderación y protección a Discord. ONYX es su motor de correlación e inteligencia de red."],
      ["Infinity Fusion Center", "Un juego de rol multijugador en el que se puede recorrer una instalación y operar un reactor desde su sala de control."],
      ["War Field", "Otro de los mundos de Roblox del estudio."]
    ],
    links: [["StromStudios en Roblox", "https://www.roblox.com/communities/12708703/StromStudios-Official-Group#!/about"], ["StromStudios en YouTube", "https://www.youtube.com/@StromStudioss"]]
  },
  ifc: {
    label: "StromStudios · Roblox · Juego de rol",
    title: "Infinity Fusion Center",
    intro: "Juego de rol multijugador ambientado en un centro de investigación con un reactor de fusión.",
    details: [
      ["Sala de control", "Las consolas y los monitores sirven para coordinar la operación del reactor."],
      ["Cámara del reactor", "La galería muestra la cámara, sus láseres y el complejo que la rodea."],
      ["Origen", "El estudio desarrolló IFC a partir de su anterior proyecto de reactor, RTF."]
    ],
    links: [["Jugar en Roblox", "https://www.roblox.com/games/12310227355/Infinity-Fusion-Center-RP"]]
  },
  koharu: {
    label: "Discord · JavaScript",
    title: "Koharu 心春",
    intro: "Koharu es un bot de código abierto para pasar el rato y personalizar comunidades de Discord.",
    details: [
      ["Roles y perfiles", "Roles personalizados con vista previa. Los boosters pueden elegir dos colores donde Discord admite degradados. Los perfiles muestran niveles y favoritos."],
      ["Anime y moda", "Búsqueda de anime y manga con AniList, calendario de estrenos, recomendaciones y generador de outfits con paletas de color."],
      ["Economía y juegos", "Economía por servidor, recompensas diarias, llaves para eventos y blackjack con monedas virtuales."],
      ["Interacciones", "Comandos de abrazos, reacciones y otras acciones con GIFs, además de funciones de moderación."]
    ],
    links: [["Ver repositorio", "https://github.com/iriss-dev/koharu"], ["Explorar su sección", "#koharu"]]
  },
  khora: {
    label: "Robótica · RP2040 · Simulación",
    title: "KHORA",
    intro: "Laboratorio de computación espacial que reúne simulaciones web, herramientas para robótica y firmware experimental.",
    details: [
      ["Simulación robótica", "Modelo de un brazo de seis articulaciones con visualización de trayectorias en 3D."],
      ["Laboratorio acústico", "Simulación de enfoque e interferencias en arreglos de ultrasonido."],
      ["Firmware", "Desarrollo con Raspberry Pi Pico, PIO y DMA. El repositorio distingue las demos de navegador de las pruebas de hardware pendientes."]
    ],
    links: [["Probar simulaciones", "https://iriss-dev.github.io/khora/"], ["Ver repositorio", "https://github.com/iriss-dev/khora"]]
  },
  blackice: {
    label: "Seguridad defensiva · Python · Linux",
    title: "BlackICE",
    intro: "Herramienta defensiva para el tráfico entrante de Linux. Reúne señales de distintas fuentes y presenta su evaluación en un panel.",
    details: [
      ["Protección", "Integración con nftables para la aplicación de políticas en el host."],
      ["Visibilidad", "Panel y API local para consultar el estado y las señales que informan las decisiones."]
    ],
    links: [["Ver repositorio", "https://github.com/iriss-dev/blackice"]]
  },
  envshield: {
    label: "Seguridad de desarrollo · TypeScript",
    title: "envshield",
    intro: "Herramienta sin dependencias externas para reducir filtraciones de secretos antes de subir cambios a Git.",
    details: [
      ["Revisión local", "Examina los cambios preparados para un commit y busca patrones de credenciales y archivos sensibles."],
      ["Integración continua", "También puede incorporarse a CI para revisar cambios en el flujo del repositorio."]
    ],
    links: [["Ver repositorio", "https://github.com/iriss-dev/envshield"]]
  },
  inmap: {
    label: "Evaluaciones de red · Python y Rust",
    title: "INMAP",
    intro: "Herramienta para documentar evaluaciones de redes y conservar evidencias en local.",
    details: [
      ["Informe", "Exporta resultados a HTML y JSON para revisar hallazgos fuera de línea, con credenciales enmascaradas de forma predeterminada."],
      ["Seguimiento", "Compara resultados de Nmap para registrar qué cambió entre evaluaciones."],
      ["Implementación", "Código en Python con un núcleo en Rust. La herramienta comprueba el alcance declarado antes de realizar una evaluación."]
    ],
    links: [["Ver repositorio", "https://github.com/iriss-dev/INMAP"]]
  },
  ip: {
    label: "Infraestructura · TypeScript · Node.js",
    title: "ip-sentinel",
    intro: "Motor local de clasificación de direcciones IP para Node.js.",
    details: [
      ["Datos en memoria", "Usa rangos CIDR organizados en un árbol radix para resolver consultas dentro del propio proceso."],
      ["Privacidad", "Puede clasificar redes privadas, centros de datos y salidas Tor sin enviar las direcciones a un servicio externo."]
    ],
    links: [["Ver repositorio", "https://github.com/iriss-dev/ip-sentinel"]]
  },
  draincord: {
    label: "Observabilidad · TypeScript · Discord",
    title: "draincord",
    intro: "Biblioteca para enviar registros a webhooks de Discord cuando los eventos llegan en ráfagas.",
    details: [
      ["Entrega", "Agrupa mensajes y ajusta los reintentos según los límites del webhook."],
      ["Persistencia", "SQLite puede guardar registros pendientes para que el proceso los vuelva a enviar después de un reinicio."]
    ],
    links: [["Ver repositorio", "https://github.com/iriss-dev/draincord"]]
  },
  perfil: {
    label: "Perfil · Markdown",
    title: "iriss-dev",
    intro: "Mi README público de GitHub reúne los ámbitos en los que trabajo y los enlaces para contactarme.",
    details: [["Áreas", "Evaluaciones de aplicaciones y redes, ingeniería defensiva, firmware y robótica."]],
    links: [["Ver repositorio", "https://github.com/iriss-dev/iriss-dev"], ["Ver perfil", "https://github.com/iriss-dev"]]
  }
};

export const englishProjects = {
  ifc: {
    label: "StromStudios · Roblox · Roleplay",
    title: "Infinity Fusion Center",
    intro: "A multiplayer roleplaying game set in a research facility built around a fusion reactor.",
    details: [
      ["Control room", "Use the consoles and monitors to coordinate reactor operations."],
      ["Reactor chamber", "The gallery shows the chamber, its lasers and the research complex around it."],
      ["Origins", "The studio developed IFC from its earlier reactor project, RTF."]
    ],
    links: ["Play on Roblox"]
  },
  axis: {
    label: "StromStudios · Discord security",
    title: "Axis",
    intro: "Axis brings together verification, moderation and audit logging to help protect and run Discord communities.",
    details: [
      ["Joining a server", "Member verification and checks to reduce abuse at the point of entry."],
      ["Containment and recovery", "Detects destructive changes and can roll them back to restore server state."],
      ["Privacy", "Uses pseudonymous identity signals to relate activity without storing raw identifiers."],
      ["Audit trail", "Audit logs signed with Ed25519. ONYX provides the event-correlation engine behind Axis."],
      ["Deployment", "The project is closed source and runs as a distributed cluster."]
    ],
    links: ["Visit Axis", "Service status"]
  },
  strom: {
    label: "Independent studio · Software and games",
    title: "StromStudios",
    intro: "I founded StromStudios in November 2021. Hyperion joined as co-founder in 2022. We build security software and multiplayer worlds on Roblox.",
    details: [
      ["Axis and ONYX", "Axis brings moderation and protection to Discord. ONYX is its network intelligence and event-correlation engine."],
      ["Infinity Fusion Center", "A multiplayer roleplaying game where you explore a facility and run a reactor from its control room."],
      ["War Field", "Another of the studio’s worlds on Roblox."]
    ],
    links: ["StromStudios on Roblox", "StromStudios on YouTube"]
  },
  koharu: {
    label: "Discord · JavaScript",
    title: "Koharu 心春",
    intro: "Koharu is an open-source bot for hanging out and making your Discord community your own.",
    details: [
      ["Roles and profiles", "Preview custom roles before applying them. Boosters can choose two colors where Discord supports gradients. Profiles show levels and favorites."],
      ["Anime and fashion", "Search anime and manga with AniList, see upcoming releases and recommendations, or generate outfits with their own color palettes."],
      ["Economy and games", "A per-server economy, daily rewards, event keys and blackjack with virtual coins."],
      ["Interactions", "Send hugs, reactions and other actions with GIFs. Koharu also includes moderation tools."]
    ],
    links: ["View repository", "Explore Koharu"]
  },
  khora: {
    label: "Robotics · RP2040 · Simulation",
    title: "KHORA",
    intro: "A spatial computing lab with browser simulations, robotics tools and experimental firmware.",
    details: [
      ["Robotics simulator", "A six-joint robot arm with trajectory playback in 3D."],
      ["Acoustic lab", "Simulate focusing and interference in ultrasound arrays."],
      ["Firmware", "Experiments with Raspberry Pi Pico, PIO and DMA. The repository documents the browser demos and the hardware tests still to be done."]
    ],
    links: ["Try the simulations", "View repository"]
  },
  blackice: {
    label: "Defensive security · Python · Linux",
    title: "BlackICE",
    intro: "A Linux ingress defense tool that collects signals from multiple sources and presents their assessment in a dashboard.",
    details: [
      ["Host protection", "Integrates with nftables to enforce policies on the host."],
      ["Visibility", "A dashboard and local API expose system status and the signals behind its decisions."]
    ],
    links: ["View repository"]
  },
  envshield: {
    label: "Developer security · TypeScript",
    title: "envshield",
    intro: "A zero-dependency tool that helps catch leaked secrets before you push changes to Git.",
    details: [
      ["Local checks", "Scans staged changes for credential patterns and sensitive files before committing."],
      ["Continuous integration", "Run it in CI to check changes as part of your repository workflow."]
    ],
    links: ["View repository"]
  },
  inmap: {
    label: "Network assessment · Python and Rust",
    title: "INMAP",
    intro: "A tool for documenting network assessments and keeping evidence locally.",
    details: [
      ["Reports", "Exports findings to HTML and JSON for offline review, with credentials masked by default."],
      ["Follow-up", "Compares Nmap results to record what changed between assessments."],
      ["Implementation", "Python tooling with a Rust core. The tool checks the declared scope before assessing a target."]
    ],
    links: ["View repository"]
  },
  ip: {
    label: "Infrastructure · TypeScript · Node.js",
    title: "ip-sentinel",
    intro: "An offline IP address classification engine for Node.js.",
    details: [
      ["In-memory lookups", "Uses a radix tree of CIDR ranges to resolve queries in the current process."],
      ["Privacy", "Identifies private networks, data centers and Tor exits without forwarding IP addresses to an external service."]
    ],
    links: ["View repository"]
  },
  draincord: {
    label: "Observability · TypeScript · Discord",
    title: "draincord",
    intro: "A library for delivering logs to Discord webhooks when events arrive in bursts.",
    details: [
      ["Delivery", "Batches messages and backs off based on the webhook’s rate limits."],
      ["Persistence", "SQLite can keep pending logs so the process can retry delivery after a restart."]
    ],
    links: ["View repository"]
  },
  perfil: {
    label: "Profile · Markdown",
    title: "iriss-dev",
    intro: "My public GitHub README describes the work I do and how to reach me.",
    details: [["Areas of work", "Network and application assessments, defensive engineering, firmware and robotics."]],
    links: ["View repository", "View profile"]
  }
};


