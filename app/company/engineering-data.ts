export const projects=[
  {
    "name": "Bro World Commerce",
    "stack": [
      "PHP 8.4",
      "Symfony 7.4",
      "CQRS / Event Sourcing",
      "RabbitMQ",
      "Kong",
      "Keycloak"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7",
    "description": {
      "en": "Documented User, Catalog and Inventory services with REST routing and asynchronous communication.",
      "de": "Dokumentierte User-, Catalog- und Inventory-Dienste mit REST-Routing und asynchroner Kommunikation.",
      "fr": "Services User, Catalog et Inventory documentés, avec routage REST et communication asynchrone."
    }
  },
  {
    "name": "Bro World Enterprise",
    "stack": [
      "Next.js",
      "React",
      "Material UI",
      "Symfony",
      "MySQL",
      "Docker"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-entreprise/blob/main/docs/COMPANY-ENGINEERING.md",
    "description": {
      "en": "Localized static website with a protected CMS and validated publication snapshots.",
      "de": "Mehrsprachige statische Website mit geschütztem CMS und geprüften Publikations-Snapshots.",
      "fr": "Site statique multilingue avec CMS protégé et snapshots de publication validés."
    }
  },
  {
    "name": "Bro World Shopware",
    "stack": [
      "Shopware",
      "Storefront",
      "Plugins"
    ],
    "source": "https://github.com/rami-aouinti/shopware-bro-world/blob/main/docs/plugins.md",
    "description": {
      "en": "Storefront customization and documented extension specifications.",
      "de": "Storefront-Anpassung und dokumentierte Erweiterungsspezifikationen.",
      "fr": "Personnalisation storefront et spécifications documentées des extensions."
    }
  },
  {
    "name": "Bro World Connect",
    "stack": [
      "OIDC",
      "Organization membership",
      "Tenant boundaries"
    ],
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md",
    "description": {
      "en": "Internal SaaS foundation; customer access requires further release checks.",
      "de": "Interne SaaS-Grundlage; Kundenzugriff erfordert weitere Freigabeprüfungen.",
      "fr": "Fondations SaaS internes ; l’accès client exige des validations supplémentaires."
    }
  }
];
export const services=[
  {
    "name": "User",
    "stack": "MySQL · Keycloak",
    "description": {
      "en": "Keycloak-linked profiles",
      "de": "Keycloak-verknüpfte Profile",
      "fr": "Profils liés à Keycloak"
    }
  },
  {
    "name": "Catalog",
    "stack": "MySQL · Redis · Elasticsearch",
    "description": {
      "en": "Product lifecycle and search",
      "de": "Produktlebenszyklus und Suche",
      "fr": "Cycle de vie produit et recherche"
    }
  },
  {
    "name": "Inventory",
    "stack": "MySQL",
    "description": {
      "en": "Stock and reservations",
      "de": "Bestand und Reservierungen",
      "fr": "Stocks et réservations"
    }
  }
];
export const practices=[
  {
    "title": {
      "en": "Identity & permissions",
      "de": "Identität & Berechtigungen",
      "fr": "Identité et permissions"
    },
    "description": {
      "en": "Enterprise uses protected administration; Connect documents membership and tenant checks as release requirements.",
      "de": "Enterprise nutzt geschützte Administration; Connect dokumentiert Mitgliedschafts- und Mandantenprüfungen als Freigabeanforderungen.",
      "fr": "Enterprise protège son administration ; Connect documente les contrôles d’adhésion et d’isolation comme critères de release."
    },
    "source": "https://github.com/rami-aouinti/bro-world-cqrs-symfony-7/blob/main/docs/saas-connect-foundation.md"
  },
  {
    "title": {
      "en": "Content integrity",
      "de": "Inhaltsintegrität",
      "fr": "Intégrité du contenu"
    },
    "description": {
      "en": "Published CMS snapshots are validated before the static build; release files are checked against SHA-256 manifests.",
      "de": "Publizierte CMS-Snapshots werden vor dem statischen Build geprüft; Release-Dateien werden anhand von SHA-256-Manifesten geprüft.",
      "fr": "Les snapshots CMS publiés sont validés avant le build statique ; les fichiers de release sont contrôlés par empreintes SHA-256."
    },
    "source": "https://github.com/rami-aouinti/bro-world-entreprise/blob/main/deploy/build-release.sh"
  },
  {
    "title": {
      "en": "Automated quality gates",
      "de": "Automatisierte Qualitätsprüfungen",
      "fr": "Contrôles qualité automatisés"
    },
    "description": {
      "en": "Website CI checks types, builds, SEO, quality budgets and browser regressions. Backend CI checks migrations and API behavior.",
      "de": "Website-CI prüft Typen, Builds, SEO, Qualitätsbudgets und Browserregressionen. Backend-CI prüft Migrationen und API-Verhalten.",
      "fr": "Website CI vérifie les types, builds, SEO, budgets qualité et régressions navigateur. Backend CI vérifie les migrations et le comportement API."
    },
    "source": "https://github.com/rami-aouinti/bro-world-entreprise/blob/main/.github/workflows/ci.yml"
  },
  {
    "title": {
      "en": "Operational recovery",
      "de": "Betriebliche Wiederherstellung",
      "fr": "Récupération opérationnelle"
    },
    "description": {
      "en": "Backup and restore rehearsal procedures are documented. A full production recovery still requires manual verification.",
      "de": "Backup- und Wiederherstellungsverfahren sind dokumentiert. Eine vollständige produktive Wiederherstellung erfordert weiterhin manuelle Prüfungen.",
      "fr": "Les procédures de sauvegarde et de répétition de restauration sont documentées. Une restauration complète en production reste à vérifier manuellement."
    },
    "source": "https://github.com/rami-aouinti/bro-world-entreprise/blob/main/deploy/COMPACT-BACKUP.md"
  }
];
export const engineeringCopy={
  "en": {
    "projects": "Project technology profiles",
    "services": "Documented Commerce services",
    "serviceNote": "Selected services from the project README, not a complete runtime inventory.",
    "practices": "Security & delivery evidence",
    "source": "Read source",
    "notice": "Repository evidence is not a live health report, security certification or availability guarantee.",
    "delivery": "Explore the documentation",
    "scope": "Source-backed engineering"
  },
  "de": {
    "projects": "Technologieprofile der Projekte",
    "services": "Dokumentierte Commerce-Dienste",
    "serviceNote": "Ausgewählte Dienste aus der Projekt-README, kein vollständiges Laufzeitinventar.",
    "practices": "Nachweise zu Sicherheit und Bereitstellung",
    "source": "Quelle lesen",
    "notice": "Repository-Nachweise sind kein Live-Status, keine Sicherheitszertifizierung und keine Verfügbarkeitsgarantie.",
    "delivery": "Dokumentation entdecken",
    "scope": "Quellenbasierte Technik"
  },
  "fr": {
    "projects": "Profils techniques des projets",
    "services": "Services Commerce documentés",
    "serviceNote": "Sélection de services du README, et non inventaire complet de l’environnement actif.",
    "practices": "Sécurité et livraison : éléments documentés",
    "source": "Consulter la source",
    "notice": "Les éléments des dépôts ne constituent ni un état de santé en direct, ni une certification de sécurité, ni une garantie de disponibilité.",
    "delivery": "Explorer la documentation",
    "scope": "Ingénierie documentée"
  }
};
