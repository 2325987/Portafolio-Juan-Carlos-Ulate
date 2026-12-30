// Edite este archivo para actualizar los datos sin cambiar el diseño.
// Coloque su fotografía y su currículum en public/ antes de activar sus rutas.
export const perfil = {
  nombre: 'Juan Carlos Ulate Cardenal',
  iniciales: 'JC',
  correo: 'juanulate08@gmail.com',
  whatsapp: '+50662407941',
  github: 'https://github.com/Epalman',
  linkedin: '',
  foto: 'foto-perfil.png',
  curriculum: '', // Ejemplo: 'curriculum.pdf'
  proyectos: [
    {
      id: 'mecatix',
      nombre: 'Mecatix',
      tipo: { es: 'Aplicación web', en: 'Web application', fr: 'Application web', it: 'Applicazione web', de: 'Webanwendung' },
      descripcion: {
        es: 'Sistema de gestión para talleres de motocicletas con citas, productos, sucursales, facturas y reportes estadísticos.',
        en: 'Motorcycle workshop management system with appointments, products, branches, invoices and statistical reports.',
        fr: 'Système de gestion pour ateliers de motos avec rendez-vous, produits, succursales, factures et rapports statistiques.',
        it: 'Sistema di gestione per officine di motocicli con appuntamenti, prodotti, filiali, fatture e report statistici.',
        de: 'Verwaltungssystem für Motorradwerkstätten mit Terminen, Produkten, Filialen, Rechnungen und statistischen Berichten.'
      },
      tecnologias: ['React', 'PHP', 'MySQL'],
      imagen: {
        src: 'https://raw.githubusercontent.com/Epalman/mecatix/0b0d5c302c9e991d86ad37cdef45bab39b4a76d2/appMecatix/src/assets/hero.png',
        alt: { es: 'Vista principal de Mecatix', en: 'Mecatix main view', fr: 'Vue principale de Mecatix', it: 'Vista principale di Mecatix', de: 'Hauptansicht von Mecatix' }
      },
      tipoEnlace: 'repositorio',
      enlace: 'https://github.com/Epalman/mecatix',
      detalles: {
        es: ['Catálogo de productos y servicios', 'Gestión de citas y facturación', 'Administración de usuarios y sucursales'],
        en: ['Product and service catalogue', 'Appointments and invoicing', 'User and branch administration'],
        fr: ['Catalogue de produits et services', 'Gestion des rendez-vous et de la facturation', 'Gestion des utilisateurs et des succursales'],
        it: ['Catalogo di prodotti e servizi', 'Gestione di appuntamenti e fatturazione', 'Gestione di utenti e filiali'],
        de: ['Produkt- und Dienstleistungskatalog', 'Termin- und Rechnungsverwaltung', 'Verwaltung von Benutzern und Filialen']
      }
    },
    {
      id: 'nass',
      nombre: 'NASS',
      tipo: { es: 'Sitio informativo', en: 'Information website', fr: 'Site d’information', it: 'Sito informativo', de: 'Informationswebsite' },
      descripcion: {
        es: 'Plataforma dedicada a la exploración espacial, noticias, expedientes y seguimiento de misiones.',
        en: 'A platform dedicated to space exploration, news, mission records and tracking.',
        fr: 'Plateforme consacrée à l’exploration spatiale, aux actualités, aux dossiers et au suivi des missions.',
        it: 'Piattaforma dedicata all’esplorazione spaziale, alle notizie, ai dossier e al monitoraggio delle missioni.',
        de: 'Plattform für Weltraumforschung, Nachrichten, Missionsakten und Missionsverfolgung.'
      },
      tecnologias: ['React', 'Vite', 'GitHub Pages'],
      imagen: {
        src: 'https://raw.githubusercontent.com/2325987/Nass/88648a1ee7de066df1efb49cd33810a72be26e62/public/imagenes/Sonda%20espacial%20orbitando%20la%20Tierra.png',
        alt: { es: 'Sonda espacial orbitando la Tierra en NASS', en: 'Space probe orbiting Earth in NASS', fr: 'Sonde spatiale en orbite autour de la Terre sur NASS', it: 'Sonda spaziale in orbita intorno alla Terra su NASS', de: 'Raumsonde in der Erdumlaufbahn auf NASS' }
      },
      enlace: 'https://2325987.github.io/Nass/',
      detalles: {
        es: ['Exploración y expedientes espaciales', 'Noticias y seguimiento de misiones', 'Interfaz bilingüe'],
        en: ['Space exploration and records', 'News and mission tracking', 'Bilingual interface'],
        fr: ['Exploration spatiale et dossiers', 'Actualités et suivi des missions', 'Interface bilingue'],
        it: ['Esplorazione spaziale e dossier', 'Notizie e monitoraggio delle missioni', 'Interfaccia bilingue'],
        de: ['Weltraumforschung und Missionsakten', 'Nachrichten und Missionsverfolgung', 'Zweisprachige Oberfläche']
      }
    },
    {
      id: 'control-guia-david',
      nombre: 'Control Guía David',
      tipo: { es: 'Aplicación web', en: 'Web application', fr: 'Application web', it: 'Applicazione web', de: 'Webanwendung' },
      descripcion: {
        es: 'Proyecto de control de guías publicado en línea.',
        en: 'Guide management project published online.',
        fr: 'Projet de gestion des guides publié en ligne.',
        it: 'Progetto di gestione delle guide pubblicato online.',
        de: 'Online veröffentlichtes Projekt zur Verwaltung von Guides.'
      },
      tecnologias: ['GitHub Pages'],
      imagen: {
        src: 'https://raw.githubusercontent.com/2325987/ControlGuiaDavid/4b04bd64d09fef2ad0c2b3263bcfb63bc2925e47/img/Logo%20Guias.png',
        alt: { es: 'Logotipo de Control Guía David', en: 'Control Guía David logo', fr: 'Logo de Control Guía David', it: 'Logo di Control Guía David', de: 'Logo von Control Guía David' },
        ajuste: 'contain'
      },
      enlace: 'https://2325987.github.io/ControlGuiaDavid/',
      detalles: {
        es: ['Aplicación disponible en GitHub Pages'],
        en: ['Application available on GitHub Pages'],
        fr: ['Application disponible sur GitHub Pages'],
        it: ['Applicazione disponibile su GitHub Pages'],
        de: ['Anwendung auf GitHub Pages verfügbar']
      }
    },
    {
      id: 'control-guia-geovanny',
      nombre: 'Control Guía Geovanny',
      tipo: { es: 'Aplicación web', en: 'Web application', fr: 'Application web', it: 'Applicazione web', de: 'Webanwendung' },
      descripcion: {
        es: 'Proyecto de control de guías publicado en línea.',
        en: 'Guide management project published online.',
        fr: 'Projet de gestion des guides publié en ligne.',
        it: 'Progetto di gestione delle guide pubblicato online.',
        de: 'Online veröffentlichtes Projekt zur Verwaltung von Guides.'
      },
      tecnologias: ['GitHub Pages'],
      imagen: {
        src: 'https://raw.githubusercontent.com/2325987/ControlGuiaGeovanny/fe0b8a6fc94bc50efe2c847e4433c2c6e2048896/img/Logo%20Guias.png',
        alt: { es: 'Logotipo de Control Guía Geovanny', en: 'Control Guía Geovanny logo', fr: 'Logo de Control Guía Geovanny', it: 'Logo di Control Guía Geovanny', de: 'Logo von Control Guía Geovanny' },
        ajuste: 'contain'
      },
      enlace: 'https://2325987.github.io/ControlGuiaGeovanny/',
      detalles: {
        es: ['Aplicación disponible en GitHub Pages'],
        en: ['Application available on GitHub Pages'],
        fr: ['Application disponible sur GitHub Pages'],
        it: ['Applicazione disponibile su GitHub Pages'],
        de: ['Anwendung auf GitHub Pages verfügbar']
      }
    },
    {
      id: 'control-guias-elodia',
      nombre: 'Control Guías Elodia',
      tipo: { es: 'Aplicación web', en: 'Web application', fr: 'Application web', it: 'Applicazione web', de: 'Webanwendung' },
      descripcion: {
        es: 'Proyecto de control de guías publicado en línea.',
        en: 'Guide management project published online.',
        fr: 'Projet de gestion des guides publié en ligne.',
        it: 'Progetto di gestione delle guide pubblicato online.',
        de: 'Online veröffentlichtes Projekt zur Verwaltung von Guides.'
      },
      tecnologias: ['GitHub Pages'],
      imagen: {
        src: 'https://raw.githubusercontent.com/2325987/ControlGuiasElodia/17021aa5c6a7502024fd8d8ff2793bc1bb463c57/img/Logo%20Guias.png',
        alt: { es: 'Logotipo de Control Guías Elodia', en: 'Control Guías Elodia logo', fr: 'Logo de Control Guías Elodia', it: 'Logo di Control Guías Elodia', de: 'Logo von Control Guías Elodia' },
        ajuste: 'contain'
      },
      enlace: 'https://2325987.github.io/ControlGuiasElodia/',
      detalles: {
        es: ['Aplicación disponible en GitHub Pages'],
        en: ['Application available on GitHub Pages'],
        fr: ['Application disponible sur GitHub Pages'],
        it: ['Applicazione disponibile su GitHub Pages'],
        de: ['Anwendung auf GitHub Pages verfügbar']
      }
    },
    {
      id: 'contabilidad',
      nombre: 'Contabilidad',
      tipo: { es: 'Aplicación web', en: 'Web application', fr: 'Application web', it: 'Applicazione web', de: 'Webanwendung' },
      descripcion: {
        es: 'Proyecto de contabilidad publicado en línea.',
        en: 'Accounting project published online.',
        fr: 'Projet de comptabilité publié en ligne.',
        it: 'Progetto di contabilità pubblicato online.',
        de: 'Online veröffentlichtes Buchhaltungsprojekt.'
      },
      tecnologias: ['GitHub Pages'],
      imagen: {
        src: 'https://raw.githubusercontent.com/2325987/Contabilidad/295815733869b6ca44865c2e1af3905571d38cf8/imagen/Finanzas.jpg',
        alt: { es: 'Imagen de finanzas del proyecto Contabilidad', en: 'Finance image from the Contabilidad project', fr: 'Image financière du projet Contabilidad', it: 'Immagine finanziaria del progetto Contabilidad', de: 'Finanzbild aus dem Projekt Contabilidad' }
      },
      enlace: 'https://2325987.github.io/Contabilidad/',
      detalles: {
        es: ['Aplicación disponible en GitHub Pages'],
        en: ['Application available on GitHub Pages'],
        fr: ['Application disponible sur GitHub Pages'],
        it: ['Applicazione disponibile su GitHub Pages'],
        de: ['Anwendung auf GitHub Pages verfügbar']
      }
    },
    {
      id: 'timecheck',
      nombre: 'TimeCheck UTN',
      tipo: { es: 'Análisis y diseño', en: 'Analysis and design', fr: 'Analyse et conception', it: 'Analisi e progettazione', de: 'Analyse und Design' },
      descripcion: {
        es: 'Propuesta académica para optimizar el control de horarios, asistencia y justificación de marcas omisas.',
        en: 'Academic proposal to improve schedule tracking, attendance and missed clock-in justifications.',
        fr: 'Proposition universitaire visant à améliorer le suivi des horaires, des présences et la justification des pointages manquants.',
        it: 'Proposta accademica per migliorare il controllo degli orari, delle presenze e la giustificazione delle timbrature mancanti.',
        de: 'Akademischer Vorschlag zur Verbesserung der Arbeitszeit- und Anwesenheitserfassung sowie der Begründung fehlender Buchungen.'
      },
      tecnologias: ['UML', 'Requerimientos', 'Análisis'],
      enlace: '',
      detalles: {
        es: ['Diagnóstico del problema', 'Modelado de procesos y casos de uso', 'Especificación de requerimientos'],
        en: ['Problem analysis', 'Process and use-case modelling', 'Requirements specification'],
        fr: ['Analyse du problème', 'Modélisation des processus et des cas d’utilisation', 'Spécification des exigences'],
        it: ['Analisi del problema', 'Modellazione dei processi e dei casi d’uso', 'Specifica dei requisiti'],
        de: ['Problemanalyse', 'Modellierung von Prozessen und Anwendungsfällen', 'Anforderungsspezifikation']
      }
    }
  ]
};
