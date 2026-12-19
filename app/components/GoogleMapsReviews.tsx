import Image from "next/image";
import {places} from "../data/map-places";
import {googleReviewSnapshot} from "../data/reviews";

export default function GoogleMapsReviews({compact = false}: {compact?: boolean}) {
  const url = places[0].listing;
  if (!url) return null;
  const snapshot = googleReviewSnapshot;
  const rating = snapshot?.rating.toFixed(1);
  const ratingLabel = rating ? rating + " out of 5" : "";
  const countLabel = snapshot ? snapshot.count +  (snapshot.count === 1 ? " review" : " reviews") : "Read reviews";
  return <div className={compact ? "google-maps-reviews is-compact" : "google-maps-reviews"}>
    <div className="google-maps-review-brand">
      <Image src="/organized_photos/brand/google-maps.svg" width={16} height={23} alt=""/>
      <strong>Google Maps</strong>
    </div>
    {snapshot && <div className="google-maps-review-score" aria-label={ratingLabel}>
      <span className="google-maps-review-stars" aria-hidden="true"><span className="review-stars-empty">★★★★★</span><span className="review-stars-filled" style={{width: (snapshot.rating / 5 * 100) + "%"}}>★★★★★</span></span>
      <strong>{rating}</strong>
    </div>}
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={snapshot ? ("Read " + countLabel + " on Google Maps") : "Read customer reviews on Google Maps"}>{snapshot ? countLabel : "Read reviews"} <span className="review-external-arrow" aria-hidden="true"/></a>
  </div>;
}
