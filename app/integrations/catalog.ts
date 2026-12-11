import type {Locale} from '../i18n';
type Integration={id:string;name:string;category:'api'|'events'|'identity'|'business'|'analytics';status:'documented'|'specified'|'proposed';products:string[];source:string;description:Record<Locale,string>};
export const integrations:Integration[]=[
  {
    "id": "rest",
    "name": "REST / Kong",
    "category": "api",
    "status": "documented",
    "products": [
      "commerce",
      "connect"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7",
    "description": {
      "en": "REST routing through Kong is documented for the Commerce platform. Customer access via Connect is not established.",
      "de": "REST-Routing über Kong ist für Commerce dokumentiert. Kundenzugriff über Connect ist nicht belegt.",
      "fr": "Le routage REST via Kong est documenté pour Commerce. L’accès client via Connect n’est pas établi."
    }
  },
  {
    "id": "events",
    "name": "RabbitMQ",
    "category": "events",
    "status": "documented",
    "products": [
      "commerce"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7",
    "description": {
      "en": "Catalog and Inventory communicate asynchronously with transactional outbox and inbox.",
      "de": "Katalog und Bestand kommunizieren asynchron über transaktionale Outbox und Inbox.",
      "fr": "Catalogue et inventaire communiquent de façon asynchrone via outbox et inbox transactionnelles."
    }
  },
  {
    "id": "identity",
    "name": "Keycloak / OIDC",
    "category": "identity",
    "status": "documented",
    "products": [
      "commerce",
      "connect"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7",
    "description": {
      "en": "Keycloak-linked profiles are documented; Connect customer authorization requires additional release gates.",
      "de": "Keycloak-verknüpfte Profile sind dokumentiert; Connect-Kundenautorisierung erfordert weitere Freigaben.",
      "fr": "Les profils liés à Keycloak sont documentés ; l’autorisation client Connect exige des validations supplémentaires."
    }
  },
  {
    "id": "erp",
    "name": "ERP Connector",
    "category": "business",
    "status": "specified",
    "products": [
      "shopware"
    ],
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md",
    "description": {
      "en": "Plugin specification for exchanging commerce data with an ERP; no verified external provider availability.",
      "de": "Plugin-Spezifikation für den Datenaustausch mit einem ERP; keine bestätigte Anbieter-Verfügbarkeit.",
      "fr": "Spécification de plugin pour échanger des données commerce avec un ERP ; aucun fournisseur externe vérifié."
    }
  },
  {
    "id": "pim",
    "name": "PIM Connector",
    "category": "business",
    "status": "specified",
    "products": [
      "shopware"
    ],
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md",
    "description": {
      "en": "Plugin specification for synchronizing product information from a PIM.",
      "de": "Plugin-Spezifikation zur Synchronisation von Produktinformationen aus einem PIM.",
      "fr": "Spécification de plugin pour synchroniser les informations produits depuis un PIM."
    }
  },
  {
    "id": "import",
    "name": "Import / Export",
    "category": "business",
    "status": "specified",
    "products": [
      "shopware"
    ],
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md",
    "description": {
      "en": "Specification for tailored commerce data imports and exports.",
      "de": "Spezifikation für kundenspezifische Datenimporte und -exporte.",
      "fr": "Spécification pour les imports et exports de données commerce personnalisés."
    }
  },
  {
    "id": "tracking",
    "name": "GA4 / GTM",
    "category": "analytics",
    "status": "specified",
    "products": [
      "shopware"
    ],
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md",
    "description": {
      "en": "Tracking plugin specification; no tracking is activated by this catalog.",
      "de": "Tracking-Plugin-Spezifikation; dieser Katalog aktiviert kein Tracking.",
      "fr": "Spécification du plugin de suivi ; ce catalogue n’active aucun tracking."
    }
  },
  {
    "id": "tenant",
    "name": "Tenant-scoped integrations",
    "category": "api",
    "status": "specified",
    "products": [
      "connect"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md",
    "description": {
      "en": "Connect foundation documents organization isolation requirements before customer routes can be exposed.",
      "de": "Die Connect-Grundlage beschreibt Mandantentrennung als Voraussetzung für Kundenrouten.",
      "fr": "Les fondations Connect décrivent les exigences d’isolation avant l’ouverture des routes clients."
    }
  },
  {
    "id": "webhooks",
    "name": "Billing webhooks",
    "category": "events",
    "status": "proposed",
    "products": [
      "connect"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md",
    "description": {
      "en": "Signed billing events and replay protection are release prerequisites; payment integration is not present in the documented foundation.",
      "de": "Signierte Abrechnungsereignisse und Replay-Schutz sind Freigabevoraussetzungen; Zahlungsintegration fehlt in der dokumentierten Grundlage.",
      "fr": "Les événements de facturation signés et la protection contre le rejeu sont des prérequis ; aucune intégration de paiement dans les fondations documentées."
    }
  }
];
export const integrationCopy={
  "en": {
    "title": "Integration marketplace",
    "intro": "Explore documented interfaces and integration specifications. This is a technical catalog, not a store or an installation service.",
    "all": "All categories",
    "search": "Search integrations",
    "source": "Source documentation",
    "empty": "No matching integrations.",
    "api": "APIs",
    "events": "Events",
    "identity": "Identity",
    "business": "Business systems",
    "analytics": "Analytics",
    "documented": "Documented",
    "specified": "Specified",
    "proposed": "Proposed",
    "open": "Explore all integrations"
  },
  "de": {
    "title": "Integrationskatalog",
    "intro": "Dokumentierte Schnittstellen und Integrationsspezifikationen entdecken. Technischer Katalog, kein Shop oder Installationsdienst.",
    "all": "Alle Kategorien",
    "search": "Integrationen suchen",
    "source": "Quelldokumentation",
    "empty": "Keine passenden Integrationen.",
    "api": "APIs",
    "events": "Ereignisse",
    "identity": "Identität",
    "business": "Geschäftssysteme",
    "analytics": "Analytics",
    "documented": "Dokumentiert",
    "specified": "Spezifiziert",
    "proposed": "Vorgeschlagen",
    "open": "Alle Integrationen entdecken"
  },
  "fr": {
    "title": "Catalogue des intégrations",
    "intro": "Explorez les interfaces documentées et les spécifications d’intégration. Catalogue technique, sans vente ni installation.",
    "all": "Toutes les catégories",
    "search": "Rechercher une intégration",
    "source": "Documentation source",
    "empty": "Aucune intégration correspondante.",
    "api": "API",
    "events": "Événements",
    "identity": "Identité",
    "business": "Systèmes métier",
    "analytics": "Analytics",
    "documented": "Documenté",
    "specified": "Spécifié",
    "proposed": "Envisagé",
    "open": "Explorer toutes les intégrations"
  }
};
