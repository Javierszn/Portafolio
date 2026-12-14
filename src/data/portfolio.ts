export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized = Record<Locale, string>;

type Service = {
  id: "development" | "security" | "automation";
  title: Localized;
  description: Localized;
  stack: string[];
};

type Project = {
  id: string;
  title: Localized;
  organization: string;
  role: Localized;
  period: Localized;
  objective: Localized;
  architecture: Localized;
  stack: string[];
  image?: string;
  galleryImage?: string;
  live?: { label: Localized; href: string }[];
};

type Credential = {
  id: string;
  title: string;
  issuer: string;
  period: Localized;
  href: string;
  credentialId?: string;
  detail?: Localized;
  image?: string;
};

type Award = {
  id: string;
  title: Localized;
  issuer: string;
  period: Localized;
  image: string;
};

export const profile = {
  name: "Javier Eduardo García Rivera",
  brand: "javier.dev",
  email: "Javier.gariv@hotmail.com",
  location: "San Luis Potosí, MX",
  github: "https://github.com/Javierszn",
  linkedin: "https://www.linkedin.com/in/javier-eduardo-garcia-rivera-991139352",
  stack: [".NET Core", "Angular", "Node.js", "TypeScript", "Python", "AWS", "SQL Server", "MongoDB", "Linux"],
  education: {
    degree: { es: "Ingeniería en Sistemas Inteligentes", en: "Intelligent Systems Engineering" },
    university: "Universidad Autónoma de San Luis Potosí (UASLP)",
    graduation: { es: "Graduación prevista · diciembre 2026", en: "Expected graduation · December 2026" },
    gpa: "86.57 / 100",
  },
  metrics: [
    { value: "02", label: { es: "Sistemas .gob.mx", en: ".gob.mx systems" }, detail: { es: "En producción", en: "In production" } },
    { value: "94.7", suffix: "/100", label: { es: "EC-Council EHE", en: "EC-Council EHE" }, detail: { es: "Puntaje de certificación", en: "Certification score" } },
    { value: "2", suffix: { es: ".º", en: "nd" }, label: { es: "Lugar · CTF", en: "Place · CTF" }, detail: { es: "INGEHACK 2025", en: "INGEHACK 2025" } },
  ],
};

export const services: Service[] = [
  {
    id: "development",
    title: { es: "Desarrollo web full-stack a medida", en: "Custom full-stack web development" },
    description: {
      es: "Lleva tus operaciones a una plataforma hecha para tu negocio. Desarrollo aplicaciones empresariales, sistemas de citas y reservas, paneles administrativos y APIs REST.",
      en: "Bring your operations into a platform built for your business. I build enterprise apps, booking systems, admin dashboards, and REST APIs.",
    },
    stack: [".NET Core", "Angular", "Node.js", "SQL Server", "MongoDB"],
  },
  {
    id: "security",
    title: { es: "Arquitectura segura y hardening", en: "Secure architecture and hardening" },
    description: {
      es: "Protege el acceso y los datos de tu sistema. Diseño autenticación segura y permisos por rol, reviso vulnerabilidades y refuerzo tu aplicación contra XSS y fuerza bruta.",
      en: "Protect access to your systems and data. I design secure authentication and role-based permissions, review vulnerabilities, and harden your app against XSS and brute force.",
    },
    stack: ["JWT · HttpOnly", "BCrypt", "RBAC", "Rate limiting"],
  },
  {
    id: "automation",
    title: { es: "Sistemas inteligentes, cloud y automatización", en: "Intelligent systems, cloud, and automation" },
    description: {
      es: "Reduce el trabajo manual y aprovecha tus datos. Desarrollo automatizaciones en Python y software interactivo, con fundamentos de IA generativa en AWS.",
      en: "Reduce manual work and make better use of your data. I develop Python automations and interactive software, drawing on AWS generative AI foundations.",
    },
    stack: ["Python", "AWS", "IA / AI", "Gamificación / Gamification"],
  },
];

export const projects: Project[] = [
  {
    id: "registro-civil",
    title: { es: "Sistemas estatales en producción", en: "State government systems in production" },
    organization: "Dirección General del Registro Civil · SLP",
    role: { es: "Desarrollador full-stack en prácticas", en: "Full-Stack Developer Intern" },
    period: { es: "Jul 2026 – actualidad", en: "Jul 2026 – present" },
    objective: {
      es: "Desarrollé dos aplicaciones para digitalizar la agenda de citas del Registro Civil y la operación del sistema CEVAR. Ambas funcionan en producción sobre HTTPS.",
      en: "I developed two applications to digitize appointment scheduling at the Civil Registry and support CEVAR operations. Both run in production over HTTPS.",
    },
    architecture: {
      es: "Bloqueo automático de intentos fallidos, rate limiting, reCAPTCHA v2, hash BCrypt y tokens JWT en cookies HttpOnly.",
      en: "Automatic failed-attempt lockout, rate limiting, reCAPTCHA v2, BCrypt hashing, and JWTs in HttpOnly cookies.",
    },
    stack: ["Angular", "ASP.NET Core", "SQL Server"],
    live: [
      { label: { es: "Portal de Citas", en: "Appointments Portal" }, href: "https://registrocivil-citas.slp.gob.mx/" },
      { label: { es: "Sistema CEVAR", en: "CEVAR System" }, href: "https://registrocivil-cevar.slp.gob.mx/" },
    ],
  },
  {
    id: "uniticket",
    title: { es: "Uniticket · Boletaje digital", en: "Uniticket · Digital ticketing" },
    organization: "Centro Cultural Bicentenario · UASLP",
    role: { es: "Líder técnico · Proyecto integrador UASLP", en: "Lead Software Developer · UASLP Capstone" },
    period: { es: "Feb 2026 – actualidad", en: "Feb 2026 – present" },
    objective: {
      es: "Lidero el desarrollo de una plataforma de boletaje y validación de accesos mediante códigos QR.",
      en: "I lead development of a ticketing platform that validates venue access through QR codes.",
    },
    architecture: {
      es: "SQL Server con 21 tablas, privacidad desde el diseño, pruebas unitarias, reCAPTCHA, bloqueo por intentos fallidos y permisos por rol (Cliente, Vendedor, Admin y Súper Admin).",
      en: "SQL Server with 21 tables, privacy by design, unit tests, reCAPTCHA, failed-attempt lockout, and role-based access (Customer, Seller, Admin, and Super Admin).",
    },
    stack: ["ASP.NET Core MVC", "C#", "SQL Server"],
    image: "/images/uniticket-expo.png",
    galleryImage: "/images/uniticket-equipo.png",
  },
  {
    id: "labmanager",
    title: { es: "LabManager · Inventario y préstamos", en: "LabManager · Inventory and loans" },
    organization: "Universidad Autónoma de San Luis Potosí",
    role: { es: "Desarrollador full-stack", en: "Full-Stack Developer" },
    period: { es: "Mar – may 2026", en: "Mar – May 2026" },
    objective: {
      es: "Centralicé el inventario y el seguimiento de préstamos de equipo de laboratorio en una aplicación web.",
      en: "I centralized lab equipment inventory and loan tracking in a web app.",
    },
    architecture: {
      es: "API REST con JWT y BCrypt, persistencia con Mongoose y rutas de la interfaz protegidas mediante Angular Guards.",
      en: "REST API with JWT and BCrypt, Mongoose persistence, and Angular Guards for frontend routes.",
    },
    stack: ["Angular", "Node.js", "Express", "MongoDB"],
  },
  {
    id: "juego-educativo",
    title: { es: "Juego educativo interactivo", en: "Interactive educational game" },
    organization: "Universidad Autónoma de San Luis Potosí",
    role: { es: "Asistente de investigación y desarrollo", en: "Research & Development Assistant" },
    period: { es: "May 2026", en: "May 2026" },
    objective: {
      es: "Investigué y desarrollé mecánicas de juego para apoyar el aprendizaje infantil de lingüística y gramática.",
      en: "I researched and developed game mechanics to help children learn linguistics and grammar.",
    },
    architecture: {
      es: "Diseño responsivo y mecánicas gamificadas orientadas al desarrollo cognitivo infantil.",
      en: "Responsive design and game mechanics focused on childhood cognitive development.",
    },
    stack: ["UI/UX", "Game Design"],
  },
];

export const credentials: Credential[] = [
  {
    id: "aws-ai",
    title: "AWS AI Fundamentals (IA sin Límites)",
    issuer: "Amazon Web Services",
    period: { es: "Oct 2026", en: "Oct 2026" },
    credentialId: "22a7f234-2d91-4038-8a7f-06554b84bb1f",
    href: "https://awsentrena.ontidwit.com/badge?id=22a7f234-2d91-4038-8a7f-06554b84bb1f",
  },
  {
    id: "aws-cloud",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    period: { es: "Oct 2026", en: "Oct 2026" },
    credentialId: "391123a6-3707-48fe-ae46-ec2a2b84bb1f",
    href: "https://www.credly.com/badges/391123a6-3707-48fe-ae46-ec2a2b84bb1f/linked_in_profile",
  },
  {
    id: "ehe",
    title: "Ethical Hacking Essentials (EHE) v1",
    issuer: "EC-Council",
    period: { es: "Mar 2026", en: "Mar 2026" },
    credentialId: "ECC3294758106",
    detail: { es: "94.7/100 · 1.er lugar de la cohorte UASLP", en: "94.7/100 · 1st place in the UASLP cohort" },
    href: "https://aspen.eccouncil.org/VerifyBadge?&type=certification&a=3p/C+l4le7PDog99DPTxCX/pAgmNh9odi0T3Se37RDs=",
    image: "/images/cert-ehe.png",
  },
  {
    id: "ccna",
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy / UASLP",
    period: { es: "Jul 2026", en: "Jul 2026" },
    credentialId: "59d97686-aadc-43ea-b2f8-7e4e292068cf",
    href: "https://www.netacad.com/certificates/?issuanceId=59d97686-aadc-43ea-b2f8-7e4e292068cf",
    image: "/images/cert-ccna.png",
  },
];

export const awards: Award[] = [
  {
    id: "ingehack",
    title: { es: "2.º lugar · CTF INGEHACK 2025", en: "2nd place · CTF INGEHACK 2025" },
    issuer: "UASLP & Policía Cibernética Municipal SSPC SLP",
    period: { es: "Oct 2025", en: "Oct 2025" },
    image: "/images/ctf-ingehack.png",
  },
  {
    id: "uaslp",
    title: { es: "1.er lugar · Cohorte UASLP", en: "1st place · UASLP cohort" },
    issuer: "Ethical Hacking Essentials · EC-Council / UASLP",
    period: { es: "Abr 2026", en: "Apr 2026" },
    image: "/images/reconocimiento-ehe-uaslp.png",
  },
];

export const process = [
  {
    title: { es: "Descubrimiento y alcance", en: "Discovery and scope" },
    description: { es: "Definimos qué necesita el negocio, qué debe incluir la primera entrega y cómo sabremos si funciona.", en: "We define what the business needs, what the first release should include, and how we’ll measure success." },
  },
  {
    title: { es: "Arquitectura y seguridad desde el diseño", en: "Architecture and security by design" },
    description: { es: "Diseño la estructura del sistema, los permisos de acceso y las medidas para proteger los datos.", en: "I design the system structure, access permissions, and safeguards for your data." },
  },
  {
    title: { es: "Desarrollo ágil con entregas", en: "Agile development and delivery" },
    description: { es: "Te comparto avances funcionales para que los pruebes y podamos ajustar prioridades.", en: "I share working increments so you can test them and we can adjust priorities." },
  },
  {
    title: { es: "Despliegue, pruebas y soporte", en: "Deployment, testing, and support" },
    description: { es: "Verifico los flujos críticos, preparo el despliegue y documento la operación del sistema.", en: "I verify critical workflows, prepare the deployment, and document how to run the system." },
  },
];

export const copy = {
  es: {
    metadataTitle: "Javier García Rivera · Desarrollo Full-Stack y Ciberseguridad",
    metadataDescription: "Desarrollo web a medida, arquitectura segura y automatización con Python. Portafolio de Javier Eduardo García Rivera, San Luis Potosí, México.",
    skip: "Ir al contenido", navigation: "Navegación principal", menuOpen: "Abrir menú", menuClose: "Cerrar menú", language: "Cambiar a inglés",
    services: "Servicios", projects: "Proyectos", certifications: "Credenciales", process: "Proceso", quote: "Hablemos",
    title: ["Construyo", "software", "seguro."],
    introduction: "Desarrollo full-stack, sistemas inteligentes y ciberseguridad defensiva para llevar tus ideas a producción.",
    start: "Iniciar un proyecto", seeProjects: "Explorar proyectos",
    available: "Disponible para proyectos freelance y consultoría", remote: "Remoto global",
    heroArchitecture: "Arquitectura full-stack", heroLayers: ["Interfaz", "API", "Datos"],
    heroSecurity: "Seguridad desde el diseño", stack: "Stack principal",
    servicesTitle: "¿Cómo puedo ayudarte?", servicesIntro: "Desarrollo y seguridad para que tu negocio pueda operar, crecer y proteger sus datos.",
    selectedWork: "Portafolio", projectsTitle: "Proyectos en acción", projectsIntro: "Desde plataformas del Registro Civil en producción hasta proyectos de ingeniería en la UASLP.",
    production: "En producción", objective: "Objetivo", architecture: "Arquitectura y seguridad",
    credentialsTitle: "Credenciales y reconocimientos", credentialsIntro: "Formación en ingeniería, seguridad y cloud.",
    training: "Formación", certificates: "Certificaciones", education: "Educación", awards: "Reconocimientos", gpa: "Promedio", verify: "Verificar credencial", diploma: "Ver diploma", recognition: "Ver reconocimiento", close: "Cerrar",
    processTitle: "Así trabajaremos juntos",
    contactSection: "Contacto", contactTitle: "¿Tienes un proyecto o necesitas blindar tu sistema?", contactAccent: "Hablemos.",
    contactIntro: "Cuéntame qué quieres resolver y en qué etapa estás. A partir de ahí podemos definir el alcance y los siguientes pasos.",
    name: "Nombre", email: "Correo electrónico", projectType: "Tipo de proyecto", message: "Mensaje",
    namePlaceholder: "Tu nombre", emailPlaceholder: "tu@empresa.com", select: "Selecciona una opción", messagePlaceholder: "¿Qué necesitas resolver?",
    other: "Otro proyecto / Tengo dudas", send: "Enviar mensaje", sending: "Enviando…", sent: "Mensaje enviado. Gracias por escribirme.",
    draftReady: "Tu mensaje está listo. Ábrelo en tu aplicación de correo para enviarlo.", openDraft: "Abrir borrador",
    sendError: "No pude enviar el mensaje. Vuelve a intentarlo o escríbeme al correo.", invalid: "Revisa los campos antes de enviar.",
    copyEmail: "Copiar correo", copied: "Correo copiado", copyError: "No se pudo copiar el correo.",
    top: "Volver arriba",
  },
  en: {
    metadataTitle: "Javier García Rivera · Full-Stack Development and Cybersecurity",
    metadataDescription: "Custom web development, secure architecture, and Python automation. Portfolio of Javier Eduardo García Rivera in San Luis Potosí, Mexico.",
    skip: "Skip to content", navigation: "Main navigation", menuOpen: "Open menu", menuClose: "Close menu", language: "Switch to Spanish",
    services: "Services", projects: "Projects", certifications: "Credentials", process: "Process", quote: "Let’s talk",
    title: ["I build", "software", "securely."],
    introduction: "Full-stack development, intelligent systems, and defensive cybersecurity to bring your ideas into production.",
    start: "Start a project", seeProjects: "Explore projects",
    available: "Available for freelance projects and consulting", remote: "Remote worldwide",
    heroArchitecture: "Full-stack architecture", heroLayers: ["Interface", "API", "Data"],
    heroSecurity: "Security by design", stack: "Core stack",
    servicesTitle: "How can I help?", servicesIntro: "Development and security to keep your business running, growing, and protecting its data.",
    selectedWork: "Portfolio", projectsTitle: "Projects in action", projectsIntro: "From Civil Registry platforms in production to engineering projects at UASLP.",
    production: "In production", objective: "Objective", architecture: "Architecture and security",
    credentialsTitle: "Credentials and recognition", credentialsIntro: "Training in engineering, security, and cloud.",
    training: "Education & training", certificates: "Certifications", education: "Education", awards: "Awards", gpa: "GPA", verify: "Verify credential", diploma: "View diploma", recognition: "View award", close: "Close",
    processTitle: "How we’ll work together",
    contactSection: "Contact", contactTitle: "Have a project or need to secure your system?", contactAccent: "Let’s talk.",
    contactIntro: "Tell me what you want to solve and where you are in the process. We can use that to define the scope and next steps.",
    name: "Name", email: "Email", projectType: "Project type", message: "Message",
    namePlaceholder: "Your name", emailPlaceholder: "you@company.com", select: "Select an option", messagePlaceholder: "What are you trying to solve?",
    other: "Other project / I have questions", send: "Send message", sending: "Sending…", sent: "Message sent. Thanks for getting in touch.",
    draftReady: "Your message is ready. Open it in your email app to send it.", openDraft: "Open email draft",
    sendError: "I couldn’t send your message. Try again or contact me by email.", invalid: "Review the form fields before sending.",
    copyEmail: "Copy email", copied: "Email copied", copyError: "Couldn’t copy the email address.",
    top: "Back to top",
  },
} satisfies Record<Locale, Record<string, string | string[]>>;
