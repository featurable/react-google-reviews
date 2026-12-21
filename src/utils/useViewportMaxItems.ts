import { useSyncExternalStore } from "react";

/**
 * Viewport breakpoints for the carousel: at or below `maxWidth` (in CSS px),
 * show at most `items` reviews at once. Checked in order, narrowest first.
 *
 * react-slick's own `responsive` option is not used, because react-slick
 * 0.31 only applies it after the window is resized, not on first render
 * (https://github.com/akiran/react-slick/issues/2446).
 */
const BREAKPOINTS = [
    { maxWidth: 640, items: 1 },
    { maxWidth: 768, items: 2 },
] as const;

const NO_LIMIT = Infinity;

const getQueries = (): MediaQueryList[] | null => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return null;
    }
    return BREAKPOINTS.map((b) => window.matchMedia(`(max-width: ${b.maxWidth}px)`));
};

const subscribe = (onChange: () => void) => {
    const queries = getQueries();
    if (!queries) return () => {};

    for (const query of queries) {
        if (typeof query.addEventListener === "function") {
            query.addEventListener("change", onChange);
        } else {
            // Safari < 14
            query.addListener(onChange);
        }
    }
    return () => {
        for (const query of queries) {
            if (typeof query.removeEventListener === "function") {
                query.removeEventListener("change", onChange);
            } else {
                query.removeListener(onChange);
            }
        }
    };
};

const getSnapshot = (): number => {
    const queries = getQueries();
    if (!queries) return NO_LIMIT;

    const index = queries.findIndex((query) => query.matches);
    return index === -1 ? NO_LIMIT : BREAKPOINTS[index].items;
};

// The server can't know the viewport width, so it renders the desktop layout;
// React then re-renders with the real value straight after hydration.
const getServerSnapshot = (): number => NO_LIMIT;

/**
 * The most reviews the carousel should show at once at the current viewport
 * width, or `Infinity` when the viewport is wider than every breakpoint.
 * Updates when the window crosses a breakpoint.
 */
export const useViewportMaxItems = (): number =>
    useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
