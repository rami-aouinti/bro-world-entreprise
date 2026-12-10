'use client';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined';
import GroupsOutlined from '@mui/icons-material/GroupsOutlined';
import DashboardCustomizeOutlined from '@mui/icons-material/DashboardCustomizeOutlined';
import SupportAgentOutlined from '@mui/icons-material/SupportAgentOutlined';
import HubOutlined from '@mui/icons-material/HubOutlined';
const icons={commerce:ShoppingBagOutlined,shopware:StorefrontOutlined,crm:GroupsOutlined,workspace:DashboardCustomizeOutlined,helpdesk:SupportAgentOutlined,connect:HubOutlined};
export function ProductIcon({id}:{id:string}){const Icon=icons[id as keyof typeof icons]||HubOutlined;return <span className={'product-mark product-'+id} aria-hidden="true"><Icon fontSize="medium"/></span>}
