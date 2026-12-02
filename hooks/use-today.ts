import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
// en-CA formats as YYYY-MM-DD in the visitor's own time zone.
const today = () => new Date().toLocaleDateString("en-CA");

/**
 * Today's date as YYYY-MM-DD, or "" on the server. Reading the clock while
 * prerendering makes Next render the whole page client-side, which hides the
 * page text from crawlers.
 */
export const useToday = () => useSyncExternalStore(subscribe, today, () => "");
