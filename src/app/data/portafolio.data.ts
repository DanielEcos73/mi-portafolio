export type Nivel = 'Básico' | 'Intermedio' | 'Avanzado';
export type Categoria = 'auto' | 'web' | 'datos' | 'gestion';

export interface Tecnologia {
  nombre: string;
  url: string;
  nivel: Nivel;
  bg: string;
  text: string;
  categoria: Categoria;
}

export interface Certificacion {
  nombre: string;
  icono: string;
  imagen: string;
  categoria: Categoria | 'otros';
}

export interface Proyecto {
  titulo: string;
  resumen: string;           // una línea para la tarjeta
  descripcion: string;
  impacto?: string;          // resultado medible: lo que más mira un reclutador
  tecnologias: string[];
  categorias: Categoria[];
  video?: string;            // demo con datos ficticios (public/demos)
  poster?: string;
  destacado?: boolean;       // aparece en la portada
  repo?: string;
  demo?: string;
}

export interface Metrica {
  valor: string;
  etiqueta: string;
}

export const METRICAS: Metrica[] = [
  { valor: '14', etiqueta: 'sistemas desarrollados o liderados' },
  { valor: '10', etiqueta: 'salas usan mis sistemas a diario' },
  { valor: '4', etiqueta: 'países en el reporte de producción' },
  { valor: '83,007', etiqueta: 'órdenes migradas sin duplicados' },
  { valor: '1,200+', etiqueta: 'empleados en el sistema biométrico' }
];

export const TECH_STACK: Tecnologia[] = [
  // --- Datos primero (tu nuevo enfoque) ---
  { nombre: 'SQL Server', url: 'https://img.shields.io/badge/SQL%20Server-CC2927?style=for-the-badge&logo=microsoft-sql-server&logoColor=white', nivel: 'Avanzado', bg: '#CC2927', text: '#ffffff', categoria: 'datos' },
  { nombre: 'Power BI', url: 'https://img.shields.io/badge/Power_BI-F2C811?style=for-the-badge&logo=powerbi&logoColor=black', nivel: 'Intermedio', bg: '#F2C811', text: '#000000', categoria: 'datos' },
  { nombre: 'Python', url: 'https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white', nivel: 'Básico', bg: '#3776AB', text: '#ffffff', categoria: 'datos' },
  // --- Web ---
  { nombre: 'MariaDB / MySQL', url: 'https://img.shields.io/badge/MariaDB%20%2F%20MySQL-003545?style=for-the-badge&logo=mariadb&logoColor=white', nivel: 'Avanzado', bg: '#003545', text: '#ffffff', categoria: 'datos' },
  { nombre: 'Express', url: 'https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white', nivel: 'Avanzado', bg: '#000000', text: '#ffffff', categoria: 'web' },
  { nombre: 'Google Apps Script', url: 'https://img.shields.io/badge/Apps%20Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white', nivel: 'Intermedio', bg: '#4285F4', text: '#ffffff', categoria: 'web' },
  { nombre: 'PM2', url: 'https://img.shields.io/badge/PM2-2B037A?style=for-the-badge&logo=pm2&logoColor=white', nivel: 'Intermedio', bg: '#2B037A', text: '#ffffff', categoria: 'web' },
  { nombre: 'Docker', url: 'https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white', nivel: 'Básico', bg: '#2496ED', text: '#ffffff', categoria: 'web' },
  { nombre: 'Angular', url: 'https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white', nivel: 'Avanzado', bg: '#DD0031', text: '#ffffff', categoria: 'web' },
  { nombre: 'Node.js', url: 'https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white', nivel: 'Avanzado', bg: '#43853D', text: '#ffffff', categoria: 'web' },
  { nombre: 'JavaScript', url: 'https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black', nivel: 'Avanzado', bg: '#F7DF1E', text: '#000000', categoria: 'web' },
  { nombre: 'PHP', url: 'https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white', nivel: 'Avanzado', bg: '#777BB4', text: '#ffffff', categoria: 'web' },
  { nombre: 'Java', url: 'https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white', nivel: 'Intermedio', bg: '#ED8B00', text: '#ffffff', categoria: 'web' },
  { nombre: 'AWS', url: 'https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white', nivel: 'Básico', bg: '#232F3E', text: '#ffffff', categoria: 'web' }
];

// Rutas SIN "/" inicial (ver Fase 1.1)
export const CERTIFICACIONES: Certificacion[] = [
  { nombre: 'Bachiller', icono: 'icon/certificado.png', imagen: 'assets/image.png', categoria: 'otros' },
  { nombre: 'INEI', icono: 'icon/estadisticas.png', imagen: 'assets/inei.PNG', categoria: 'datos' },
  { nombre: 'Modelamiento de Datos - UNI', icono: 'icon/bases-de-datos.png', imagen: 'assets/modelamientoDatos.PNG', categoria: 'datos' },
  { nombre: 'Principios de Big Data - Movistar', icono: 'icon/da.png', imagen: 'assets/bigdata.PNG', categoria: 'datos' },
  { nombre: 'Power BI', icono: 'icon/informes.png', imagen: 'assets/bi.PNG', categoria: 'datos' },
  { nombre: 'Coding For Data', icono: 'icon/codigo2.png', imagen: 'assets/codinfordaa.PNG', categoria: 'datos' },
  { nombre: 'Estadística', icono: 'icon/grafico.png', imagen: 'assets/estadistica.PNG', categoria: 'datos' },
  { nombre: 'Encuestas', icono: 'icon/resultados-de-la-encuesta.png', imagen: 'assets/encuestas.PNG', categoria: 'datos' },
  { nombre: 'Excel Intermedio', icono: 'icon/sobresalir.png', imagen: 'assets/exel2.PNG', categoria: 'datos' },
  { nombre: 'AWS Cloud & Serverless', icono: 'icon/almacenamiento-en-la-nube.png', imagen: 'assets/aws.PNG', categoria: 'web' },
  { nombre: 'Java', icono: 'icon/logotipo-de-java.png', imagen: 'assets/java.PNG', categoria: 'web' },
  { nombre: 'Ciberseguridad y Hacking Ético', icono: 'icon/proteger.png', imagen: 'assets/ciberseguridadetico.PNG', categoria: 'web' },
  { nombre: 'Cisco: Introducción a la Ciberseguridad', icono: 'icon/anonimo.png', imagen: 'assets/ciberseguridad.PNG', categoria: 'web' },
  { nombre: 'Estrategias Ágiles - Grupo Romero', icono: 'icon/agil.png', imagen: 'assets/estrategiasagiles.PNG', categoria: 'gestion' }
  // Sugerencia: retirar "Excel Básico", "HTML", "Tech For Everyone",
  // "Inteligencia Emocional" y "Seguridad en el Trabajo" del perfil principal.
  // No restan, pero diluyen los certificados de datos. Pueden ir en el CV.
];

export const PROYECTOS: Proyecto[] = [
  {
    titulo: 'Central de Pedidos',
    resumen: 'Las órdenes de pedido de todas las salas en una sola web.',
    descripcion: 'Reemplazó los sistemas separados de cada sala. Cada sala registra sus pedidos, coordinación asigna los envíos y la sala confirma la recepción completa o parcial, con avisos de falta de stock. Incluye el respaldo y la importación de las órdenes históricas de cada sala.',
    impacto: '10 salas y oficina · 83,007 órdenes históricas migradas sin duplicados.',
    tecnologias: ['Node.js', 'Express', 'MariaDB', 'JWT', 'PM2'],
    categorias: ['web', 'datos'],
    video: 'demos/pedidos.mp4',
    poster: 'demos/pedidos.jpg',
    destacado: true
  },
  {
    titulo: 'Sistema Recaudo · Cuadres automáticos por correo',
    resumen: 'Cada jefa de sala recibe su cuadre diario y lo confirma con un clic.',
    descripcion: 'Un proceso programado consulta la base de datos y envía a cada sala el cuadre del día anterior, con las diferencias marcadas. La jefa registra el billetero contado de cada máquina y confirma la recepción. La hora, las columnas y los destinatarios se configuran desde una hoja de Google, y cada envío queda registrado.',
    impacto: '10 salas reciben su cuadre sin llenar nada a mano; reintento automático cada 15 minutos.',
    tecnologias: ['Node.js', 'MariaDB', 'Nodemailer', 'Google Apps Script', 'Tareas programadas'],
    categorias: ['auto', 'datos'],
    video: 'demos/cuadres.mp4',
    poster: 'demos/cuadres.jpg',
    destacado: true
  },
  {
    titulo: 'Chequeo diario de máquinas y alertas',
    resumen: 'Resumen de las 8:00 y alertas al momento cuando una máquina cambia de estado.',
    descripcion: 'Dos correos automáticos: el resumen diario de qué salas hicieron su chequeo y cuántas máquinas están inoperativas o en observación, que se actualiza solo cuando una sala completa el suyo; y una alerta al momento cada vez que una máquina se malogra, pasa a observación o queda arreglada.',
    impacto: '10 salas monitoreadas cada día sin revisar sala por sala.',
    tecnologias: ['Sistema Recaudo', 'Correos automáticos', 'Alertas en tiempo real'],
    categorias: ['auto', 'datos'],
    video: 'demos/chequeo.mp4',
    poster: 'demos/chequeo.jpg',
    destacado: true
  },
  {
    titulo: 'Reporte consolidado de producción',
    resumen: 'Producción por máquina y por hora de cuatro países, enviada sola.',
    descripcion: 'Arma y envía por correo la producción de cada máquina por hora: un corte a media mañana y el cierre del día con el consolidado en PDF adjunto, un reporte por país.',
    impacto: 'Perú, Colombia, Chile y Australia, todos los días.',
    tecnologias: ['SQL', 'Reportes PDF', 'Correos automáticos'],
    categorias: ['auto', 'datos'],
    video: 'demos/produccion.mp4',
    poster: 'demos/produccion.jpg'
  },
  {
    titulo: 'Migración del sistema de sorteos diarios',
    resumen: 'Los sorteos de cada sala, ahora en un panel web con usuarios y roles.',
    descripcion: 'Pasé los sorteos diarios del servidor anterior al panel web del Sistema Recaudo: se eligen sala y fecha, se verifica que no haya duplicados y se crean en un clic todos los sorteos del día con sus horarios.',
    impacto: 'Sorteos de todas las salas gestionados desde un solo panel.',
    tecnologias: ['Panel web', 'Usuarios y roles', 'Migración'],
    categorias: ['web'],
    video: 'demos/sorteos.mp4',
    poster: 'demos/sorteos.jpg'
  },
  {
    titulo: 'Backend de tickets y canjes',
    resumen: 'Tickets, canjes y clientes con impresión directa en las ticketeras de caja.',
    descripcion: 'API para tickets, canjes, clientes y productos, con registro de impresoras por equipo e impresión de texto e imágenes directamente en las ticketeras térmicas de caja.',
    tecnologias: ['Node.js', 'Express', 'SQL Server', 'JWT', 'Impresoras térmicas'],
    categorias: ['web']
  },
  {
    titulo: 'Sistema de control de asistencia biométrico',
    resumen: 'Tareo corporativo conectado a relojes biométricos.',
    descripcion: 'Arquitectura y desarrollo completo de un sistema de tareo corporativo. El backend se comunica vía TCP/IP con dispositivos ZKTeco e implementa un motor de cruce de ventanas de tiempo para turnos rotativos de 24 horas y amanecidas.',
    impacto: 'Más de 1,200 empleados a nivel nacional.',
    tecnologias: ['Angular', 'Node.js', 'SQL Server', 'TCP/IP Sockets', 'JWT'],
    categorias: ['web', 'datos']
  },
  {
    titulo: 'Consultas de Ludopatía (MINCETUR)',
    resumen: 'Validación en tiempo real contra el registro oficial.',
    descripcion: 'Sistema de validación del registro de ludopatía integrado con la API oficial de MINCETUR para consultas en tiempo real.',
    tecnologias: ['API REST', 'SQL Server', 'PHP'],
    categorias: ['web']
  },
  {
    titulo: 'Sistema de control de maquinaria',
    resumen: 'Registro centralizado de máquinas de 10 salas.',
    descripcion: 'Arquitectura y registro centralizado para la gestión de maquinaria en 10 salas, con alta disponibilidad en servidores locales.',
    tecnologias: ['Laravel', 'Angular', 'SQL Server', 'Docker'],
    categorias: ['web', 'datos']
  },
  {
    titulo: 'Migración tecnológica del sistema de casinos',
    resumen: 'De PHP nativo a una aplicación Angular.',
    descripcion: 'Modernización del sistema de casinos desde PHP nativo hacia una SPA en Angular.',
    tecnologias: ['Angular', 'TypeScript'],
    categorias: ['web']
  },
  {
    titulo: 'Gestión de pagos manuales',
    resumen: 'Pagos con evidencia fotográfica y auditoría.',
    descripcion: 'Registro de pagos manuales con captura de evidencia por cámara en tiempo real y auditoría de transacciones.',
    tecnologias: ['PHP', 'JavaScript', 'MySQL'],
    categorias: ['web']
  },
  {
    titulo: 'Sistema de tickets de soporte',
    resumen: 'Soporte técnico con roles y reportes automáticos.',
    descripcion: 'Plataforma de soporte técnico con roles, asignación de técnicos y reportes PDF automatizados.',
    tecnologias: ['PHP', 'FPDF', 'MySQL'],
    categorias: ['web']
  },
  {
    titulo: 'Lector de QR con WebSockets',
    resumen: 'Lectura de QR con comunicación en tiempo real.',
    descripcion: 'Lectura de códigos QR con comunicación bidireccional en tiempo real mediante WebSockets y túnel ngrok.',
    tecnologias: ['Java', 'Spring Boot', 'WebSockets', 'ngrok'],
    categorias: ['web']
  },
  {
    titulo: 'Facturación electrónica multisede (SUNAT)',
    resumen: 'Proyecto coordinado y soporte continuo con Contabilidad y el proveedor.',
    descripcion: 'Gestión del proyecto de facturación electrónica para múltiples puntos de venta, con correlatividad por sede y RUC según SUNAT. Doy soporte continuo en cambios del sistema, pagos, aperturas y correlativos, en coordinación con Contabilidad y el proveedor.',
    tecnologias: ['Gestión de proyectos', 'SUNAT', 'Facturación electrónica'],
    categorias: ['gestion']
  },
  {
    titulo: 'Consultoría BPM · INEI',
    resumen: 'Modelado de procesos estadísticos As-Is / To-Be.',
    descripcion: 'Análisis y modelado de procesos estadísticos (As-Is / To-Be) con metodología BPM para optimizar flujos de producción de datos.',
    tecnologias: ['Bizagi', 'BPMN', 'Análisis de datos'],
    categorias: ['datos', 'gestion']
  }
];
