import {LegalPage,legalMetadata} from '../legal/legal-page';
export const metadata=legalMetadata('en','impressum');
export default function Page(){return <LegalPage locale="en" kind="impressum"/>}
