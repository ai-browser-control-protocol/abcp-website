/**
 * Product chapter at /{locale}. Canonical home for each language.
 */
import { ChapterPage, chapterMetadata } from "@/features/seo/chapterPage";

export const generateMetadata = chapterMetadata("product");
export default ChapterPage("product");
