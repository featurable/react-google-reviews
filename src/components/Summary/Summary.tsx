/** @jsxImportSource @emotion/react */

import { css } from "@emotion/react";
import clsx from "clsx";
import { FC } from "react";
import { SummaryCSSProps } from "../../types/cssProps";
import { Theme } from "../../types/review";
import { GoogleIcon } from "../Google/GoogleIcon";
import { StarIcon } from "../StarRating/StarIcon";

// Same max-width and side padding as the carousel (room for the arrows), plus
// the 8px card gutter on the bar, so it lines up with the review cards below
// whichever box-sizing the page uses.
const summary = css`
    max-width: 1280px;
    margin: 0 auto 8px;
    padding: 0 40px;
`;

const summaryBar = css`
    margin: 0 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 16px;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1),
        0 1px 2px -1px rgb(0 0 0 / 0.1);
    line-height: 1.25;
`;

const summaryBarLight = css`
    background: white;
    border: 1px solid #e5e7eb;
    color: #111827;
`;

const summaryBarDark = css`
    background: #111827;
    border: 1px solid #374151;
    color: #f9fafb;
`;

const group = css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
`;

const summaryGoogleIcon = css`
    height: 28px;
    width: 28px;
`;

const summaryLabel = css`
    font-size: 16px;
    font-weight: 600;
`;

const summaryRating = css`
    font-size: 18px;
    font-weight: 700;
`;

const summaryStars = css`
    position: relative;
    display: inline-flex;
`;

const starRow = css`
    display: flex;

    & > svg {
        flex: none;
        height: 20px;
        width: 20px;
    }
`;

// Filled stars on top of the empty ones, clipped to the average rating.
const summaryStarsFilled = css`
    position: absolute;
    left: 0;
    top: 0;
    overflow: hidden;
    color: #f8af0d;
`;

const summaryStarsEmptyLight = css`
    color: #d1d5db;
`;

const summaryStarsEmptyDark = css`
    color: #4b5563;
`;

const summaryReviewCount = css`
    font-size: 14px;
    text-decoration: none;
`;

const summaryReviewCountLink = css`
    &:hover {
        text-decoration: underline;
    }
`;

const summaryReviewCountLight = css`
    color: #4b5563;
`;

const summaryReviewCountDark = css`
    color: #d1d5db;
`;

type SummaryProps = {
    averageRating: number;
    totalReviewCount: number;
    profileUrl?: string | null;
    theme?: Theme;
    summaryLabel?: string;
    summaryReviewCountFormatter?: (totalReviewCount: number) => string;
};

const defaultSummaryReviewCountFormatter = (totalReviewCount: number) =>
    `Based on ${totalReviewCount} review${totalReviewCount === 1 ? "" : "s"}`;

/**
 * Summary bar shown above the carousel: Google icon, label, average rating
 * with stars, and the total review count (linked to the Google profile when
 * a URL is known).
 */
export const Summary: FC<SummaryProps & SummaryCSSProps> = ({
    averageRating,
    totalReviewCount,
    profileUrl,
    theme = "light",
    summaryLabel: label = "Google Reviews",
    summaryReviewCountFormatter = defaultSummaryReviewCountFormatter,
    summaryClassName,
    summaryStyle,
    summaryLightClassName,
    summaryLightStyle,
    summaryDarkClassName,
    summaryDarkStyle,
    summaryGoogleIconClassName,
    summaryGoogleIconStyle,
    summaryLabelClassName,
    summaryLabelStyle,
    summaryRatingClassName,
    summaryRatingStyle,
    summaryStarsClassName,
    summaryStarsStyle,
    summaryReviewCountClassName,
    summaryReviewCountStyle,
}) => {
    const isLight = theme === "light";
    const fill = Math.max(0, Math.min(100, (averageRating / 5) * 100));
    const reviewCountText = summaryReviewCountFormatter(totalReviewCount);
    const stars = [0, 1, 2, 3, 4].map((i) => <StarIcon key={i} />);
    const reviewCountCss = [
        summaryReviewCount,
        isLight ? summaryReviewCountLight : summaryReviewCountDark,
    ];

    return (
        <div css={summary}>
            <div
                css={[summaryBar, isLight ? summaryBarLight : summaryBarDark]}
                className={clsx(
                    summaryClassName,
                    isLight ? summaryLightClassName : summaryDarkClassName
                )}
                style={{
                    ...summaryStyle,
                    ...(isLight ? summaryLightStyle : summaryDarkStyle),
                }}
            >
                <span css={group}>
                    <GoogleIcon
                        css={summaryGoogleIcon}
                        className={summaryGoogleIconClassName}
                        style={summaryGoogleIconStyle}
                    />
                    <span
                        css={summaryLabel}
                        className={summaryLabelClassName}
                        style={summaryLabelStyle}
                    >
                        {label}
                    </span>
                </span>
                <span css={group}>
                    <span
                        css={summaryRating}
                        className={summaryRatingClassName}
                        style={summaryRatingStyle}
                    >
                        {averageRating.toFixed(1)}
                    </span>
                    <span
                        aria-hidden="true"
                        css={[
                            summaryStars,
                            isLight
                                ? summaryStarsEmptyLight
                                : summaryStarsEmptyDark,
                        ]}
                        className={summaryStarsClassName}
                        style={summaryStarsStyle}
                    >
                        <span css={starRow}>{stars}</span>
                        <span
                            css={[starRow, summaryStarsFilled]}
                            style={{ width: `${fill}%` }}
                        >
                            {stars}
                        </span>
                    </span>
                </span>
                {profileUrl ? (
                    <a
                        href={profileUrl}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        css={[...reviewCountCss, summaryReviewCountLink]}
                        className={summaryReviewCountClassName}
                        style={summaryReviewCountStyle}
                    >
                        {reviewCountText}
                    </a>
                ) : (
                    <span
                        css={reviewCountCss}
                        className={summaryReviewCountClassName}
                        style={summaryReviewCountStyle}
                    >
                        {reviewCountText}
                    </span>
                )}
            </div>
        </div>
    );
};
