import GalleryViewer from "../components/GalleryViewer";
import {storePhotos,asset} from "../data/salon";
export const metadata={title:"Gallery | Calle 82 Nails & Beauty Spa"};
export default function Page(){return <main id="main-content" tabIndex={-1} className="section-wrap content-section"><h1>Gallery</h1><GalleryViewer photos={[...storePhotos.map(p=>({...p,category:"Salon"})),{src:asset(5),alt:"Service menu",category:"Menus"},{src:asset(7),alt:"Spa pedicure menu",category:"Menus"}]}/></main>}
