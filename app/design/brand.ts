import assets from '../generated/brand.json';
import defaultLogo from '../media/logo.png';
import defaultBrandImage from '../media/brand.jpg';
export type BrandAsset={src:string;alt:string};
// CMS assignments take precedence over the checked-in corporate identity.
export const brandAssets:Record<string,BrandAsset>={
 brand:{src:defaultLogo.src,alt:'Bro World'},
 favicon:{src:defaultLogo.src,alt:'Bro World'},
 ...assets
};
export const homepageBrandImage={src:defaultBrandImage.src,width:defaultBrandImage.width,height:defaultBrandImage.height};
