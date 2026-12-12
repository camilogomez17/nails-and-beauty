import GalleryViewer from "../components/GalleryViewer";
import {storePhotos} from "../data/salon";
export const metadata={title:"Gallery"};
export default function Page(){return <main className="section-wrap content-section"><h1>Gallery</h1><GalleryViewer photos={storePhotos}/></main>}
