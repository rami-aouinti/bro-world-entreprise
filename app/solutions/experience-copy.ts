import type {Locale} from '../i18n';
export const experienceCopy={
  "en": {
    "eyebrow": "Product experience",
    "title": "Discover the project",
    "scope": "Explore the experience",
    "source": "Read project documentation",
    "live": "Open public project",
    "liveNote": "Explore the public storefront. No purchase or account creation is required to browse.",
    "docNote": "Source documentation describes the project, not guaranteed commercial availability.",
    "concept": "Illustrative product journey",
    "conceptNote": "This is a proposed workflow, not an interactive demo or evidence of deployed functionality.",
    "verified": "Documented project journey",
    "verifiedNote": "Based on project documentation; individual workflows may require a local demo environment or authorization.",
    "jump": "Explore this solution",
    "overview": "Overview",
    "focus": "Capabilities",
    "cases": "Use cases",
    "docs": "Documentation",
    "related": "Related solutions",
    "gallery": "Screenshots"
  },
  "de": {
    "eyebrow": "Produkterlebnis",
    "title": "Das Projekt entdecken",
    "scope": "Erlebnis erkunden",
    "source": "Projektdokumentation lesen",
    "live": "Öffentliches Projekt öffnen",
    "liveNote": "Entdecken Sie den öffentlichen Storefront. Zum Stöbern ist kein Kauf oder Konto erforderlich.",
    "docNote": "Die Quelldokumentation beschreibt das Projekt, nicht eine garantierte kommerzielle Verfügbarkeit.",
    "concept": "Beispielhafter Produktablauf",
    "conceptNote": "Ein vorgeschlagener Ablauf, keine interaktive Demo oder Bestätigung produktiver Funktionen.",
    "verified": "Dokumentierter Projektablauf",
    "verifiedNote": "Basiert auf der Projektdokumentation. Einzelne Abläufe können eine lokale Demo-Umgebung oder Berechtigungen erfordern.",
    "jump": "Diese Lösung erkunden",
    "overview": "Übersicht",
    "focus": "Funktionsbereiche",
    "cases": "Anwendungsfälle",
    "docs": "Dokumentation",
    "related": "Verwandte Lösungen",
    "gallery": "Screenshots"
  },
  "fr": {
    "eyebrow": "Expérience produit",
    "title": "Découvrir le projet",
    "scope": "Explorer l’expérience",
    "source": "Lire la documentation du projet",
    "live": "Ouvrir le projet public",
    "liveNote": "Explorez la boutique publique sans obligation d’achat ni de création de compte.",
    "docNote": "La documentation décrit le projet, sans garantir sa disponibilité commerciale.",
    "concept": "Parcours produit illustratif",
    "conceptNote": "Un parcours proposé, et non une démonstration interactive ou une preuve de fonctionnalités déployées.",
    "verified": "Parcours documenté du projet",
    "verifiedNote": "Fondé sur la documentation du projet. Certains parcours peuvent nécessiter un environnement de démonstration local ou une autorisation.",
    "jump": "Explorer cette solution",
    "overview": "Présentation",
    "focus": "Domaines fonctionnels",
    "cases": "Cas d’usage",
    "docs": "Documentation",
    "related": "Solutions associées",
    "gallery": "Captures"
  }
};
export const experienceEntries:({id:string;source?:string}&Record<Locale,string[][]>)[]=[
  {
    "id": "commerce",
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7",
    "en": [
      [
        "Browse the catalog",
        "Explore products and their details in the storefront."
      ],
      [
        "Follow an order",
        "The local demo documentation describes orders and simulated payment flows."
      ],
      [
        "Review fulfillment",
        "The documented administration workflow covers suppliers, payments and returns."
      ]
    ],
    "de": [
      [
        "Katalog durchsuchen",
        "Produkte und Details im Storefront entdecken."
      ],
      [
        "Bestellung verfolgen",
        "Die lokale Demo-Dokumentation beschreibt Bestellungen und simulierte Zahlungen."
      ],
      [
        "Abwicklung prüfen",
        "Der dokumentierte Administrationsablauf umfasst Lieferanten, Zahlungen und Retouren."
      ]
    ],
    "fr": [
      [
        "Parcourir le catalogue",
        "Explorer les produits et leurs détails dans la boutique."
      ],
      [
        "Suivre une commande",
        "La documentation de démonstration locale décrit les commandes et les paiements simulés."
      ],
      [
        "Examiner le traitement",
        "Le parcours d’administration documenté couvre fournisseurs, paiements et retours."
      ]
    ]
  },
  {
    "id": "shopware",
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md",
    "en": [
      [
        "Explore the storefront",
        "Review the Shopware storefront development project."
      ],
      [
        "Review extension specifications",
        "The plugin catalog describes intended business capabilities."
      ],
      [
        "Evaluate a local setup",
        "Use the repository instructions in a disposable development environment."
      ]
    ],
    "de": [
      [
        "Storefront entdecken",
        "Das Shopware-Storefront-Entwicklungsprojekt ansehen."
      ],
      [
        "Erweiterungen prüfen",
        "Der Plugin-Katalog beschreibt vorgesehene fachliche Funktionen."
      ],
      [
        "Lokale Umgebung bewerten",
        "Repository-Anleitungen in einer isolierten Entwicklungsumgebung nutzen."
      ]
    ],
    "fr": [
      [
        "Explorer le storefront",
        "Découvrir le projet de développement Shopware."
      ],
      [
        "Examiner les extensions",
        "Le catalogue des plugins décrit les fonctions métier envisagées."
      ],
      [
        "Évaluer une installation locale",
        "Utiliser les instructions du dépôt dans un environnement de développement isolé."
      ]
    ]
  },
  {
    "id": "crm",
    "en": [
      [
        "Organize customer context",
        "Group relevant customer information."
      ],
      [
        "Track interactions",
        "Illustrate how follow-ups might be organized."
      ],
      [
        "Review priorities",
        "Identify the next business action."
      ]
    ],
    "de": [
      [
        "Kundenkontext organisieren",
        "Relevante Kundeninformationen bündeln."
      ],
      [
        "Interaktionen verfolgen",
        "Eine mögliche Organisation von Folgeaktionen darstellen."
      ],
      [
        "Prioritäten prüfen",
        "Den nächsten fachlichen Schritt bestimmen."
      ]
    ],
    "fr": [
      [
        "Organiser le contexte client",
        "Regrouper les informations pertinentes."
      ],
      [
        "Suivre les interactions",
        "Illustrer une organisation possible des suivis."
      ],
      [
        "Examiner les priorités",
        "Identifier la prochaine action métier."
      ]
    ]
  },
  {
    "id": "workspace",
    "en": [
      [
        "Organize work",
        "Group tasks and information by context."
      ],
      [
        "Plan activities",
        "Illustrate a structured personal workflow."
      ],
      [
        "Review progress",
        "Identify upcoming tasks and information needs."
      ]
    ],
    "de": [
      [
        "Arbeit organisieren",
        "Aufgaben und Informationen nach Kontext bündeln."
      ],
      [
        "Aktivitäten planen",
        "Einen strukturierten persönlichen Ablauf darstellen."
      ],
      [
        "Fortschritt prüfen",
        "Anstehende Aufgaben und Informationsbedarf erkennen."
      ]
    ],
    "fr": [
      [
        "Organiser le travail",
        "Regrouper les tâches et informations par contexte."
      ],
      [
        "Planifier les activités",
        "Illustrer un parcours de travail structuré."
      ],
      [
        "Examiner l’avancement",
        "Identifier les prochaines tâches et besoins d’information."
      ]
    ]
  },
  {
    "id": "helpdesk",
    "en": [
      [
        "Capture a request",
        "Describe the issue and relevant context."
      ],
      [
        "Organize a ticket",
        "Illustrate classification and assignment."
      ],
      [
        "Track resolution",
        "Review the response and next action."
      ]
    ],
    "de": [
      [
        "Anfrage erfassen",
        "Problem und relevanten Kontext beschreiben."
      ],
      [
        "Ticket organisieren",
        "Klassifizierung und Zuweisung darstellen."
      ],
      [
        "Lösung verfolgen",
        "Antwort und nächsten Schritt prüfen."
      ]
    ],
    "fr": [
      [
        "Recueillir une demande",
        "Décrire le problème et son contexte."
      ],
      [
        "Organiser un ticket",
        "Illustrer la classification et l’attribution."
      ],
      [
        "Suivre la résolution",
        "Examiner la réponse et la prochaine action."
      ]
    ]
  },
  {
    "id": "connect",
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md",
    "en": [
      [
        "Establish identity",
        "Review documented organization and membership boundaries."
      ],
      [
        "Define integration scope",
        "The foundation describes tenant isolation requirements."
      ],
      [
        "Review release gates",
        "Check the documented prerequisites before exposing customer routes."
      ]
    ],
    "de": [
      [
        "Identität festlegen",
        "Dokumentierte Organisations- und Mitgliedschaftsgrenzen prüfen."
      ],
      [
        "Integration eingrenzen",
        "Die Grundlage beschreibt Anforderungen an Mandantentrennung."
      ],
      [
        "Freigabekriterien prüfen",
        "Dokumentierte Voraussetzungen vor Kundenfreigabe prüfen."
      ]
    ],
    "fr": [
      [
        "Établir l’identité",
        "Examiner les frontières documentées des organisations et adhésions."
      ],
      [
        "Définir le périmètre d’intégration",
        "Les fondations décrivent les exigences d’isolation des organisations."
      ],
      [
        "Examiner les critères de release",
        "Vérifier les prérequis documentés avant d’exposer les routes clients."
      ]
    ]
  }
];
