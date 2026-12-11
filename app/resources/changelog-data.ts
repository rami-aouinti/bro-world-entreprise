export const repositories=[
  {
    "id": "enterprise",
    "name": "Bro World Enterprise",
    "repo": "bro-world-entreprise"
  },
  {
    "id": "commerce",
    "name": "Bro World Commerce",
    "repo": "bro-world-cqrs-symfony-7"
  },
  {
    "id": "shopware",
    "name": "Bro World Shopware",
    "repo": "shopware-bro-world"
  }
];
export const changes: {project:string;sha:string;date:string;type:'feature'|'fix';title:{en:string;de:string;fr:string}}[]=[
  {
    "project": "enterprise",
    "sha": "565d75fa4f24ae936ee6c8e7cd8aabd983360e0f",
    "date": "2026-12-11T02:25:21Z",
    "type": "feature",
    "title": {
      "en": "Engineering center",
      "de": "Engineering Center",
      "fr": "Centre d’ingénierie"
    }
  },
  {
    "project": "enterprise",
    "sha": "f3096509b7076346cf325425620412776eefa0de",
    "date": "2026-12-11T02:23:23Z",
    "type": "feature",
    "title": {
      "en": "Integration marketplace",
      "de": "Integrationskatalog",
      "fr": "Catalogue des intégrations"
    }
  },
  {
    "project": "enterprise",
    "sha": "c3ebcdd3738986d5b38741abb176a19bf1dee795",
    "date": "2026-12-11T02:20:39Z",
    "type": "feature",
    "title": {
      "en": "SEO content studio",
      "de": "SEO-Content-Studio",
      "fr": "Studio de contenu SEO"
    }
  },
  {
    "project": "commerce",
    "sha": "9a74ccbd3338e44041d60fd49f0598bf0235ca87",
    "date": "2026-12-10T21:20:23Z",
    "type": "fix",
    "title": {
      "en": "Theme-aware purchase and checkout buttons",
      "de": "Theme-Farben für Kauf- und Checkout-Buttons",
      "fr": "Couleurs du thème pour les boutons d’achat et de commande"
    }
  },
  {
    "project": "commerce",
    "sha": "5b4b8e34e86d103d021637a89c787259b2f7a2f4",
    "date": "2026-12-10T21:03:55Z",
    "type": "fix",
    "title": {
      "en": "Sticky desktop payment summary",
      "de": "Fixierte Zahlungsübersicht auf Desktop",
      "fr": "Récapitulatif de paiement fixe sur ordinateur"
    }
  },
  {
    "project": "commerce",
    "sha": "4ccbd3cd0a8c4087627f7d67c37470dc4435db46",
    "date": "2026-12-10T21:03:45Z",
    "type": "fix",
    "title": {
      "en": "Checkout scrolling and spacing",
      "de": "Checkout-Scrollverhalten und Abstände",
      "fr": "Défilement et espacements du checkout"
    }
  },
  {
    "project": "shopware",
    "sha": "b52461180d0429f2d561fc0324b4904926e5c36e",
    "date": "2026-12-10T19:40:49Z",
    "type": "fix",
    "title": {
      "en": "Purchase button SCSS compatibility",
      "de": "SCSS-Kompatibilität der Kaufbuttons",
      "fr": "Compatibilité SCSS des boutons d’achat"
    }
  },
  {
    "project": "shopware",
    "sha": "2f07c2c79e8494bf7ad5c54cb893a21348930e0e",
    "date": "2026-12-10T19:35:34Z",
    "type": "feature",
    "title": {
      "en": "Storefront branding and appearance",
      "de": "Storefront-Branding und Erscheinungsbild",
      "fr": "Identité et apparence du storefront"
    }
  },
  {
    "project": "shopware",
    "sha": "8773085c7a9d55e0758287f6070b4242295aab4b",
    "date": "2026-12-10T19:13:36Z",
    "type": "fix",
    "title": {
      "en": "Checkout layout scope",
      "de": "Geltungsbereich des Checkout-Layouts",
      "fr": "Périmètre du layout checkout"
    }
  }
];
export const changelogCopy={
  "en": {
    "title": "Release & changelog center",
    "intro": "Selected repository changes. A commit is not a tagged release or evidence of production deployment.",
    "asOf": "Repository snapshot: 11 December 2026 (UTC)",
    "all": "All projects",
    "allTypes": "All changes",
    "feature": "Feature",
    "fix": "Fix",
    "source": "View commit",
    "history": "Repository history",
    "releases": "GitHub releases",
    "noReleases": "No published GitHub releases were returned for these repositories at snapshot time.",
    "empty": "No matching changes.",
    "more": "Explore project history"
  },
  "de": {
    "title": "Release- und Änderungsverlauf",
    "intro": "Ausgewählte Repository-Änderungen. Ein Commit ist weder ein getaggtes Release noch ein Nachweis produktiver Bereitstellung.",
    "asOf": "Repository-Stand: 11. Dezember 2026 (UTC)",
    "all": "Alle Projekte",
    "allTypes": "Alle Änderungen",
    "feature": "Funktion",
    "fix": "Korrektur",
    "source": "Commit ansehen",
    "history": "Repository-Verlauf",
    "releases": "GitHub-Releases",
    "noReleases": "Zum Zeitpunkt der Erfassung wurden für diese Repositories keine veröffentlichten GitHub-Releases zurückgegeben.",
    "empty": "Keine passenden Änderungen.",
    "more": "Projektverlauf entdecken"
  },
  "fr": {
    "title": "Centre des releases et changelog",
    "intro": "Sélection de changements des dépôts. Un commit n’est ni une release taguée ni une preuve de déploiement en production.",
    "asOf": "Instantané des dépôts : 11 décembre 2026 (UTC)",
    "all": "Tous les projets",
    "allTypes": "Tous les changements",
    "feature": "Fonctionnalité",
    "fix": "Correction",
    "source": "Voir le commit",
    "history": "Historique du dépôt",
    "releases": "Releases GitHub",
    "noReleases": "Aucune release GitHub publiée n’a été retournée pour ces dépôts lors de la consultation.",
    "empty": "Aucun changement correspondant.",
    "more": "Explorer l’historique des projets"
  }
};
