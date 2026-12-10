export const locales=['en','de','fr'] as const;
export type Locale=typeof locales[number];
export function localeFromPath(path:string):Locale {const first=path.split('/')[1];return first==='de'||first==='fr'?first:'en'}
export function localizedPath(locale:Locale,path:string){const clean=path.replace(/^\/(de|fr)(?=\/|$)/,'')||'/';return locale==='en'?clean:'/'+locale+(clean.startsWith('/')?clean:'/'+clean)}
export const navText={en:{solutions:'Solutions',technology:'Technology',about:'About',resources:'Resources',explore:'Explore',ecosystem:'Our ecosystem',connected:'Connected digital solutions.',all:'View all solutions',skip:'Skip to content',footer:'Digital solutions & software engineering',top:'Back to top',language:'Language'},de:{solutions:'Lösungen',technology:'Technologie',about:'Über uns',resources:'Ressourcen',explore:'Entdecken',ecosystem:'Unser Ökosystem',connected:'Vernetzte digitale Lösungen.',all:'Alle Lösungen ansehen',skip:'Zum Inhalt springen',footer:'Digitale Lösungen & Softwareentwicklung',top:'Nach oben',language:'Sprache'},fr:{solutions:'Solutions',technology:'Technologies',about:'À propos',resources:'Ressources',explore:'Découvrir',ecosystem:'Notre écosystème',connected:'Des solutions digitales connectées.',all:'Voir toutes les solutions',skip:'Aller au contenu',footer:'Solutions digitales & ingénierie logicielle',top:'Retour en haut',language:'Langue'}} as const;
export const productCopy={
de:[
['Digitaler Handel','Eine modulare E-Commerce-Plattform mit unabhängigen Diensten und vernetzten Einkaufserlebnissen.',['Produktsuche und Katalog','Bestellungen und Zahlungen','Bestand und Versand']],
['Commerce-Erweiterungen','Themes und Erweiterungen für das Shopware-Ökosystem.',['Storefront-Erlebnis','Theme-Anpassung','Commerce-Erweiterungen']],
['Kundenbeziehungen','Ein Lösungsbereich für Kundenbeziehungen und Geschäftsprozesse.',['Kundeninformationen','Beziehungsprozesse','Geschäftseinblicke']],
['Produktivität','Ein Lösungsbereich für vernetzte Arbeit, Informationen und Zusammenarbeit.',['Arbeitsorganisation','Informationsmanagement','Teamprozesse']],
['Kundenservice','Ein Lösungsbereich für strukturierten Support und Ticketmanagement.',['Supportanfragen','Ticketorganisation','Serviceprozesse']],
['Integration','Ein Lösungsbereich zur Verbindung von Anwendungen über APIs und Workflows.',['API-Integration','Systemvernetzung','Workflow-Orchestrierung']]
],
fr:[
['Commerce digital','Une plateforme e-commerce modulaire fondée sur des services indépendants et des expériences connectées.',['Découverte et catalogue','Commandes et paiements','Stocks et livraison']],
['Extensions e-commerce','Des thèmes et extensions pour l’écosystème Shopware.',['Expérience storefront','Personnalisation des thèmes','Extensions commerce']],
['Relations clients','Un domaine de solutions pour les relations clients et les processus métier.',['Informations clients','Processus relationnels','Analyses métier']],
['Productivité','Un domaine de solutions pour le travail connecté, les informations et la collaboration.',['Organisation du travail','Gestion des informations','Processus collaboratifs']],
['Service client','Un domaine de solutions pour le support structuré et la gestion des tickets.',['Demandes de support','Organisation des tickets','Processus de service']],
['Intégration','Un domaine de solutions pour connecter les applications via des API et des workflows.',['Intégration API','Connectivité des systèmes','Orchestration des workflows']]
]} as const;
