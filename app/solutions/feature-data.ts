import type {Locale} from '../i18n';
export type FeatureStatus='documented'|'specified'|'proposed';
export type Feature={product:string;id:string;status:FeatureStatus;title:Record<Locale,string>;description:Record<Locale,string>;source?:string};
export const features:Feature[]=[
  {
    "product": "commerce",
    "id": "catalog",
    "status": "documented",
    "title": {
      "en": "Product catalog & search",
      "de": "Produktkatalog & Suche",
      "fr": "Catalogue & recherche"
    },
    "description": {
      "en": "Catalog service and product discovery",
      "de": "Katalogdienst und Produktsuche",
      "fr": "Service catalogue et découverte des produits"
    },
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7"
  },
  {
    "product": "commerce",
    "id": "orders",
    "status": "documented",
    "title": {
      "en": "Orders & simulated payments",
      "de": "Bestellungen & simulierte Zahlungen",
      "fr": "Commandes & paiements simulés"
    },
    "description": {
      "en": "Local commerce fixture workflows",
      "de": "Lokale Commerce-Demoabläufe",
      "fr": "Parcours de démonstration locale"
    },
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7"
  },
  {
    "product": "commerce",
    "id": "stock",
    "status": "documented",
    "title": {
      "en": "Stock & returns",
      "de": "Bestand & Retouren",
      "fr": "Stocks & retours"
    },
    "description": {
      "en": "Inventory and documented return flows",
      "de": "Bestand und dokumentierte Retourenabläufe",
      "fr": "Inventaire et parcours de retour documentés"
    },
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7"
  },
  {
    "product": "shopware",
    "id": "themes",
    "status": "specified",
    "title": {
      "en": "Storefront themes",
      "de": "Storefront-Themes",
      "fr": "Thèmes storefront"
    },
    "description": {
      "en": "Theme customization specifications",
      "de": "Spezifikationen zur Theme-Anpassung",
      "fr": "Spécifications de personnalisation"
    },
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md"
  },
  {
    "product": "shopware",
    "id": "erp",
    "status": "specified",
    "title": {
      "en": "ERP & PIM connectors",
      "de": "ERP- & PIM-Konnektoren",
      "fr": "Connecteurs ERP & PIM"
    },
    "description": {
      "en": "Plugin catalog specifications",
      "de": "Spezifikationen im Plugin-Katalog",
      "fr": "Spécifications du catalogue de plugins"
    },
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md"
  },
  {
    "product": "shopware",
    "id": "extensions",
    "status": "specified",
    "title": {
      "en": "Commerce extensions",
      "de": "Commerce-Erweiterungen",
      "fr": "Extensions commerce"
    },
    "description": {
      "en": "Pricing, loyalty and analytics specifications",
      "de": "Spezifikationen für Preise, Treue und Analysen",
      "fr": "Spécifications de tarification, fidélité et analyse"
    },
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md"
  },
  {
    "product": "connect",
    "id": "identity",
    "status": "documented",
    "title": {
      "en": "Organization & membership",
      "de": "Organisation & Mitgliedschaft",
      "fr": "Organisation & adhésion"
    },
    "description": {
      "en": "Documented internal SaaS foundation",
      "de": "Dokumentierte interne SaaS-Grundlage",
      "fr": "Fondations SaaS internes documentées"
    },
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md"
  },
  {
    "product": "connect",
    "id": "isolation",
    "status": "specified",
    "title": {
      "en": "Tenant isolation",
      "de": "Mandantentrennung",
      "fr": "Isolation des organisations"
    },
    "description": {
      "en": "Documented security prerequisites",
      "de": "Dokumentierte Sicherheitsanforderungen",
      "fr": "Prérequis de sécurité documentés"
    },
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md"
  },
  {
    "product": "connect",
    "id": "customer",
    "status": "proposed",
    "title": {
      "en": "Customer integration access",
      "de": "Kundenintegration",
      "fr": "Accès intégration client"
    },
    "description": {
      "en": "Subject to release gates",
      "de": "Abhängig von Freigabekriterien",
      "fr": "Soumis aux critères de release"
    }
  },
  {
    "product": "crm",
    "id": "customers",
    "status": "proposed",
    "title": {
      "en": "Customer records",
      "de": "Kundendaten",
      "fr": "Fiches clients"
    },
    "description": {
      "en": "Proposed customer information module",
      "de": "Vorgeschlagenes Kundeninformationsmodul",
      "fr": "Module d’information client envisagé"
    }
  },
  {
    "product": "crm",
    "id": "followup",
    "status": "proposed",
    "title": {
      "en": "Follow-up workflows",
      "de": "Kontaktverfolgung",
      "fr": "Suivi commercial"
    },
    "description": {
      "en": "Proposed interaction tracking",
      "de": "Vorgeschlagene Interaktionsverfolgung",
      "fr": "Suivi des interactions envisagé"
    }
  },
  {
    "product": "crm",
    "id": "insights",
    "status": "proposed",
    "title": {
      "en": "Business insights",
      "de": "Geschäftseinblicke",
      "fr": "Analyses métier"
    },
    "description": {
      "en": "Proposed reporting scope",
      "de": "Vorgeschlagener Reporting-Umfang",
      "fr": "Périmètre reporting envisagé"
    }
  },
  {
    "product": "workspace",
    "id": "tasks",
    "status": "proposed",
    "title": {
      "en": "Task organization",
      "de": "Aufgabenorganisation",
      "fr": "Organisation des tâches"
    },
    "description": {
      "en": "Proposed work planning",
      "de": "Vorgeschlagene Arbeitsplanung",
      "fr": "Planification du travail envisagée"
    }
  },
  {
    "product": "workspace",
    "id": "information",
    "status": "proposed",
    "title": {
      "en": "Information management",
      "de": "Informationsverwaltung",
      "fr": "Gestion de l’information"
    },
    "description": {
      "en": "Proposed shared information scope",
      "de": "Vorgeschlagener Informationsbereich",
      "fr": "Périmètre information envisagé"
    }
  },
  {
    "product": "workspace",
    "id": "collaboration",
    "status": "proposed",
    "title": {
      "en": "Collaboration",
      "de": "Zusammenarbeit",
      "fr": "Collaboration"
    },
    "description": {
      "en": "Proposed team workflows",
      "de": "Vorgeschlagene Teamabläufe",
      "fr": "Parcours collaboratifs envisagés"
    }
  },
  {
    "product": "helpdesk",
    "id": "tickets",
    "status": "proposed",
    "title": {
      "en": "Ticket intake",
      "de": "Ticketerfassung",
      "fr": "Réception des tickets"
    },
    "description": {
      "en": "Proposed support request workflow",
      "de": "Vorgeschlagener Supportablauf",
      "fr": "Parcours de demande envisagé"
    }
  },
  {
    "product": "helpdesk",
    "id": "routing",
    "status": "proposed",
    "title": {
      "en": "Classification & assignment",
      "de": "Klassifizierung & Zuweisung",
      "fr": "Classification & attribution"
    },
    "description": {
      "en": "Proposed ticket organization",
      "de": "Vorgeschlagene Ticketorganisation",
      "fr": "Organisation des tickets envisagée"
    }
  },
  {
    "product": "helpdesk",
    "id": "resolution",
    "status": "proposed",
    "title": {
      "en": "Resolution tracking",
      "de": "Lösungsverfolgung",
      "fr": "Suivi de résolution"
    },
    "description": {
      "en": "Proposed support follow-up",
      "de": "Vorgeschlagene Supportverfolgung",
      "fr": "Suivi support envisagé"
    }
  }
];
export const featureCopy={
  "en": {
    "features": "Feature catalog",
    "roadmap": "Proposed roadmap",
    "intro": "Status reflects the evidence currently available, not commercial readiness.",
    "all": "All statuses",
    "documented": "Documented",
    "specified": "Specified",
    "proposed": "Proposed",
    "source": "Source documentation",
    "empty": "No features match this filter.",
    "notice": "Proposed next steps are editorial suggestions, not committed releases or dates.",
    "next": [
      "Validate scope",
      "Review implementation and tests",
      "Review release readiness"
    ]
  },
  "de": {
    "features": "Funktionskatalog",
    "roadmap": "Vorgeschlagene Roadmap",
    "intro": "Der Status beschreibt die vorhandenen Nachweise, nicht die kommerzielle Verfügbarkeit.",
    "all": "Alle Status",
    "documented": "Dokumentiert",
    "specified": "Spezifiziert",
    "proposed": "Vorgeschlagen",
    "source": "Quelldokumentation",
    "empty": "Keine passenden Funktionen.",
    "notice": "Die nächsten Schritte sind Vorschläge, keine verbindlichen Releases oder Termine.",
    "next": [
      "Umfang prüfen",
      "Implementierung und Tests prüfen",
      "Freigabereife prüfen"
    ]
  },
  "fr": {
    "features": "Catalogue des fonctionnalités",
    "roadmap": "Roadmap proposée",
    "intro": "Le statut reflète les éléments documentés, pas la disponibilité commerciale.",
    "all": "Tous les statuts",
    "documented": "Documenté",
    "specified": "Spécifié",
    "proposed": "Envisagé",
    "source": "Documentation source",
    "empty": "Aucune fonctionnalité correspondante.",
    "notice": "Ces prochaines étapes sont des propositions, sans engagement de release ni de date.",
    "next": [
      "Valider le périmètre",
      "Examiner l’implémentation et les tests",
      "Vérifier les critères de release"
    ]
  }
};
