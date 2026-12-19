export type ReviewSnapshot = {
  rating: number;
  count: number;
  checkedOn: string;
};

// Only display a rating and count when both have been verified against this business's listing.
export const googleReviewSnapshot: ReviewSnapshot | null = {rating: 5.0, count: 58, checkedOn: "2026-12-19"};
