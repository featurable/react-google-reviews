import { GoogleReview, GoogleReviewV2, FeaturableAPIResponseV1, FeaturableAPIResponseV2 } from '../types/review';

/**
 * Transforms a v2 GoogleReview into v1 format for backwards compatibility
 */
export function transformV2ReviewToV1(reviewV2: GoogleReviewV2): GoogleReview {
    return {
        reviewId: reviewV2.id,
        reviewer: {
            profilePhotoUrl: reviewV2.author?.photoUrl ?? '',
            displayName: reviewV2.author?.name ?? 'Anonymous',
            isAnonymous: !reviewV2.author?.name,
        },
        starRating: reviewV2.rating ? reviewV2.rating.value : 0,
        comment: reviewV2.text,
        // `publishedAt` is when the review was posted on Google. `createdAt` /
        // `updatedAt` are Featurable's own record timestamps and change on sync,
        // so they must not be shown as the review date. The v2 API has no
        // "edited on Google" time, so `updateTime` is always null.
        createTime: reviewV2.publishedAt ?? null,
        updateTime: null,
    };
}

/**
 * Transforms a v2 API response into v1 format for backwards compatibility
 */
export function transformV2ResponseToV1(responseV2: FeaturableAPIResponseV2): FeaturableAPIResponseV1 {
    if (!responseV2.success) {
        return { success: false };
    }

    return {
        success: true,
        profileUrl: responseV2.widget.gbpLocationSummary.writeAReviewUri,
        totalReviewCount: responseV2.widget.gbpLocationSummary.reviewsCount,
        averageRating: responseV2.widget.gbpLocationSummary.rating,
        reviews: responseV2.widget.reviews.map(transformV2ReviewToV1),
    };
}

/**
 * Type guard to check if response is v2
 */
export function isV2Response(
    response: FeaturableAPIResponseV1 | FeaturableAPIResponseV2
): response is FeaturableAPIResponseV2 {
    if (!response.success) return false;

    return 'widget' in response;
}
