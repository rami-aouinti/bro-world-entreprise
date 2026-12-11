import {brandAssets,homepageBrandImage} from './brand';
export function BrandLogo(){return <img src={brandAssets.brand.src} alt="" width={48} height={48} decoding="async"/>}
export function BrandVisual(){return <div className="wrap homepage-brand-section"><figure className="homepage-brand-visual"><img src={homepageBrandImage.src} width={homepageBrandImage.width} height={homepageBrandImage.height} alt="Bro World" loading="lazy" decoding="async"/></figure></div>}
