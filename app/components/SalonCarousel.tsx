import PhotoCarousel from "./PhotoCarousel";
import { storePhotos } from "../data/salon";
export default function SalonCarousel(){return <PhotoCarousel photos={storePhotos} label="Salon photos" sizes="(max-width: 760px) 100vw, 58vw"/>;}
