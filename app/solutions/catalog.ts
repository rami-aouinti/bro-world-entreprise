export type Solution = {id:string; name:string; category:string; description:string; focus:string[]; status:string; href?:string};
export const solutions: Solution[] = [
{id:'commerce',name:'Commerce',category:'Digital commerce',description:'A modular e-commerce platform designed around independent services and connected shopping experiences.',focus:['Product discovery and catalog','Orders and payment workflows','Inventory and fulfillment'],status:'Public project',href:'https://shop.bro-world.de/'},
{id:'shopware',name:'Shopware',category:'Commerce extensions',description:'A collection of storefront themes and extensions for the Shopware ecosystem.',focus:['Storefront experience','Theme customization','Commerce extensions'],status:'Project overview'},
{id:'crm',name:'CRM',category:'Customer relationships',description:'A solution area for organizing customer relationships and business processes.',focus:['Customer information','Relationship workflows','Business insights'],status:'Solution area'},
{id:'workspace',name:'Workspace',category:'Productivity',description:'A solution area for connected work, information and collaboration.',focus:['Work organization','Information management','Team workflows'],status:'Solution area'},
{id:'helpdesk',name:'HelpDesk',category:'Customer experience',description:'A solution area for structured customer support and ticket management.',focus:['Support requests','Ticket organization','Service workflows'],status:'Solution area'},
{id:'connect',name:'Connect',category:'Integration',description:'An integration solution area for connecting applications through APIs and workflows.',focus:['API integration','System connectivity','Workflow orchestration'],status:'Project overview'}
];
